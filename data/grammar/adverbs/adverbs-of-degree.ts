import type { MistakeLevel } from "@/data/grammar/types";

export const adverbsOfDegreeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Put degree adverbs before adjectives or adverbs, and use very much or really with verbs.",
    items: [
      {
        id: "adverbs-adverbs-of-degree-l1-r1",
        options: [
          { text: "The grammar test was very difficult.", incorrect: false },
          { text: "The living room is quite warm today.", incorrect: false },
          { text: "I really like this new song.", incorrect: false },
          { text: "The tea is enough hot to drink now.", incorrect: true, correction: "The tea is hot enough to drink now.", explanation: "Enough comes after an adjective (hot enough), not before it." },
          { text: "We have enough time to finish the lesson.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l1-r2",
        options: [
          { text: "I very like the quiet café near our school.", incorrect: true, correction: "I really like the quiet café near our school.", explanation: "Do not use very directly before a verb; use really or very much at the end." },
          { text: "She speaks English clearly enough for everyone.", incorrect: false },
          { text: "I am a little tired after the long walk.", incorrect: false },
          { text: "The mountain air is extremely cold tonight.", incorrect: false },
          { text: "There are too many cars in the city centre.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l1-r3",
        options: [
          { text: "The train is surprisingly fast on this route.", incorrect: false },
          { text: "She likes her new job very much.", incorrect: false },
          { text: "The blue suitcase is very heavy.", incorrect: false },
          { text: "We have time enough to catch the early bus.", incorrect: true, correction: "We have enough time to catch the early bus.", explanation: "Put enough before a noun (enough time)." },
          { text: "He drove quite slowly through the narrow street.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l1-r4",
        options: [
          { text: "The bag is too heavy for carry up the stairs.", incorrect: true, correction: "The bag is too heavy to carry up the stairs.", explanation: "Use too + adjective + to + base verb (to carry)." },
          { text: "This woollen scarf is fairly soft.", incorrect: false },
          { text: "They enjoyed the museum tour very much.", incorrect: false },
          { text: "The water in the lake is very cold.", incorrect: false },
          { text: "My cousin is slightly taller than me.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l1-r5",
        options: [
          { text: "That answer is completely wrong.", incorrect: false },
          { text: "The view from the hill is absolutely beautiful.", incorrect: false },
          { text: "He is very interested in modern history.", incorrect: false },
          { text: "The soup is warm enough for the children.", incorrect: false },
          { text: "She very enjoys baking bread on Sundays.", incorrect: true, correction: "She really enjoys baking bread on Sundays.", explanation: "Use really or very much with a verb like enjoys, not very on its own." },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l1-r6",
        options: [
          { text: "The concert hall was extremely crowded last night.", incorrect: false },
          { text: "Our kitchen is not enough big for six people.", incorrect: true, correction: "Our kitchen is not big enough for six people.", explanation: "Enough follows an adjective: big enough." },
          { text: "We really want to visit Lisbon next spring.", incorrect: false },
          { text: "The morning bus was a little late today.", incorrect: false },
          { text: "She answered every question very carefully.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l1-r7",
        options: [
          { text: "I very miss my friends from university.", incorrect: true, correction: "I miss my friends from university very much.", explanation: "Use very much at the end (or really before miss), not very before the verb." },
          { text: "This armchair is quite comfortable.", incorrect: false },
          { text: "There is too much noise in the hallway.", incorrect: false },
          { text: "The instructions are extremely clear.", incorrect: false },
          { text: "He speaks French fairly well.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l1-r8",
        options: [
          { text: "The coffee is too hot to drink right now.", incorrect: false },
          { text: "We are really pleased with the new timetable.", incorrect: false },
          { text: "She thanked the volunteers very much.", incorrect: false },
          { text: "The street is enough wide for two bicycles.", incorrect: true, correction: "The street is wide enough for two bicycles.", explanation: "Put enough after the adjective (wide enough)." },
          { text: "It is slightly warmer today than yesterday.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l1-r9",
        options: [
          { text: "The library is very quiet before noon.", incorrect: false },
          { text: "They very wanted to see the lighthouse before sunset.", incorrect: true, correction: "They really wanted to see the lighthouse before sunset.", explanation: "Use really (or very much at the end) with the verb wanted." },
          { text: "This backpack is light enough to carry all day.", incorrect: false },
          { text: "The rain fell quite heavily for an hour.", incorrect: false },
          { text: "He is almost ready to leave for the station.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l1-r10",
        options: [
          { text: "The film was really exciting from start to finish.", incorrect: false },
          { text: "She plays the piano extraordinarily well.", incorrect: false },
          { text: "We have enough chairs for all the guests.", incorrect: false },
          { text: "He very prefers tea to coffee in the morning.", incorrect: true, correction: "He much prefers tea to coffee in the morning.", explanation: "Do not put very directly before a verb like prefers; use much or really." },
          { text: "The soup tastes a little salty today.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use degree adverbs with verbs and adverbs, and distinguish too from very.",
    items: [
      {
        id: "adverbs-adverbs-of-degree-l2-r1",
        options: [
          { text: "She speaks clearly enough for everyone at the back to hear.", incorrect: false },
          { text: "We almost missed the last ferry because of traffic.", incorrect: false },
          { text: "He enjoyed the photography workshop very much.", incorrect: false },
          { text: "The apple pie was too delicious, so we asked for another slice.", incorrect: true, correction: "The apple pie was very delicious, so we asked for another slice.", explanation: "Too means more than is wanted; use very (or really) for a positive quality." },
          { text: "The new printer works remarkably quietly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l2-r2",
        options: [
          { text: "The hikers were nearly exhausted when they reached the hut.", incorrect: false },
          { text: "The box was very heavy for me to lift alone.", incorrect: true, correction: "The box was too heavy for me to lift alone.", explanation: "Use too (not very) when the degree prevents something from happening." },
          { text: "He drives extremely carefully in heavy fog.", incorrect: false },
          { text: "I barely had time to grab my coat before the bus arrived.", incorrect: false },
          { text: "The second chapter is fairly easy to understand.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l2-r3",
        options: [
          { text: "She nearly forgot to lock the back gate.", incorrect: false },
          { text: "The museum was quite busy on Sunday afternoon.", incorrect: false },
          { text: "We very appreciated your quick reply to our email.", incorrect: true, correction: "We really appreciated your quick reply to our email.", explanation: "Do not use very directly before a verb; use really or very much." },
          { text: "The ice is not thick enough to skate on safely.", incorrect: false },
          { text: "He completed the crossword puzzle surprisingly quickly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l2-r4",
        options: [
          { text: "The water was too warm, so we enjoyed swimming for an hour.", incorrect: true, correction: "The water was very warm, so we enjoyed swimming for an hour.", explanation: "Use very (not too) when the result is positive." },
          { text: "I hardly know anyone in this new neighbourhood yet.", incorrect: false },
          { text: "The instructions were written clearly enough for beginners.", incorrect: false },
          { text: "They walked rather slowly up the steep cobblestone street.", incorrect: false },
          { text: "The glass is completely full of fresh orange juice.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l2-r5",
        options: [
          { text: "He worked hard enough to pass all his exams.", incorrect: false },
          { text: "The train arrived slightly earlier than scheduled.", incorrect: false },
          { text: "She really loves painting landscapes by the coast.", incorrect: false },
          { text: "The suitcase is very small to hold four winter coats.", incorrect: true, correction: "The suitcase is too small to hold four winter coats.", explanation: "Use too + adjective + to + verb when the size is insufficient." },
          { text: "The audience was totally silent during the violin solo.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l2-r6",
        options: [
          { text: "We almost always eat dinner together at seven.", incorrect: false },
          { text: "The soup tasted a bit spicy, though still pleasant.", incorrect: false },
          { text: "He very dislikes waiting in long airport queues.", incorrect: true, correction: "He really dislikes waiting in long airport queues.", explanation: "Use really or strongly with a verb like dislikes, not very." },
          { text: "The bridge is strong enough to carry heavy buses.", incorrect: false },
          { text: "She finished the assignment remarkably neatly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l2-r7",
        options: [
          { text: "The hotel staff were too helpful, making our stay unforgettable.", incorrect: true, correction: "The hotel staff were very helpful, making our stay unforgettable.", explanation: "Use very (not too) to praise a positive quality." },
          { text: "I barely recognised my cousin after five years.", incorrect: false },
          { text: "The path was too muddy to walk without boots.", incorrect: false },
          { text: "They listened very attentively to the guest speaker.", incorrect: false },
          { text: "The evening air felt fairly cool beside the lake.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l2-r8",
        options: [
          { text: "She is old enough to travel to London by herself.", incorrect: false },
          { text: "The concert was absolutely fantastic from the first note.", incorrect: false },
          { text: "He explained the rules very well, so nobody felt confused.", incorrect: false },
          { text: "The coffee was very bitter for me to finish without milk.", incorrect: true, correction: "The coffee was too bitter for me to finish without milk.", explanation: "Use too when the degree causes a negative result." },
          { text: "We have nearly finished painting the spare bedroom.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l2-r9",
        options: [
          { text: "The old clock runs surprisingly accurately.", incorrect: false },
          { text: "I very enjoyed the documentary about Arctic explorers.", incorrect: true, correction: "I enjoyed the documentary about Arctic explorers very much.", explanation: "Use very much at the end (or really before enjoyed), not very." },
          { text: "The hallway is bright enough to read a map clearly.", incorrect: false },
          { text: "He was slightly disappointed by the rainy weather.", incorrect: false },
          { text: "There is too much sugar in this bottled tea.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l2-r10",
        options: [
          { text: "She hardly ever drinks coffee after five o'clock.", incorrect: false },
          { text: "The wooden bench was quite wet after the morning shower.", incorrect: false },
          { text: "They arrived early enough to choose front-row seats.", incorrect: false },
          { text: "The train was very crowded to find any empty seats.", incorrect: true, correction: "The train was too crowded to find any empty seats.", explanation: "Use too + adjective + to + verb to show an impossible result." },
          { text: "The chef seasoned the roasted vegetables very carefully.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Match degree adverbs with gradable, extreme, and negative words in longer sentences.",
    items: [
      {
        id: "adverbs-adverbs-of-degree-l3-r1",
        options: [
          { text: "Although the first question was fairly simple, the second part was extremely demanding.", incorrect: false },
          { text: "Without an offline map, navigating those forest trails is totally impossible.", incorrect: false },
          { text: "The new ferry is slightly faster than the boat we took last summer.", incorrect: false },
          { text: "He couldn't barely see the road signs through the thick evening mist.", incorrect: true, correction: "He could barely see the road signs through the thick evening mist.", explanation: "Barely is already negative in meaning, so do not combine it with couldn't." },
          { text: "Her latest article is quite different from anything she wrote last year.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l3-r2",
        options: [
          { text: "The museum was completely empty when the doors opened at nine.", incorrect: false },
          { text: "Because the speaker talked very quickly, some students struggled to take notes.", incorrect: false },
          { text: "This updated software is very faster than the version we used in spring.", incorrect: true, correction: "This updated software is much faster than the version we used in spring.", explanation: "Do not use very before a comparative adjective; use much, far, or slightly." },
          { text: "We had almost finished setting up the chairs when the guests arrived.", incorrect: false },
          { text: "The soup tasted slightly salty, yet it was still enjoyable.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l3-r3",
        options: [
          { text: "She was utterly amazed by how well the old clock kept time.", incorrect: false },
          { text: "I am rather worried about the forecast for tomorrow's boat trip.", incorrect: false },
          { text: "He didn't hardly sleep before his morning flight to Dublin.", incorrect: true, correction: "He hardly slept before his morning flight to Dublin.", explanation: "Hardly already means almost not; do not use didn't with it." },
          { text: "The instructions were clear enough for first-time visitors to follow.", incorrect: false },
          { text: "After the storm, the coastal road was completely impassable.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l3-r4",
        options: [
          { text: "The winter wind felt very freezing along the exposed harbour wall.", incorrect: true, correction: "The winter wind felt absolutely freezing along the exposed harbour wall.", explanation: "Freezing is an extreme adjective, so use absolutely or completely instead of very." },
          { text: "Although the hotel is modestly priced, its rooms are remarkably clean.", incorrect: false },
          { text: "We barely had enough fuel to reach the next motorway service area.", incorrect: false },
          { text: "The second workshop proved far more practical than the opening talk.", incorrect: false },
          { text: "She was quite right to double-check the figures before printing.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l3-r5",
        options: [
          { text: "The two signatures on the document looked completely identical.", incorrect: false },
          { text: "Even after two hours of practice, the melody remained fairly tricky.", incorrect: false },
          { text: "That wooden bridge is a little stronger than the old footbridge.", incorrect: false },
          { text: "She almost didn't recognise nobody in the crowded station.", incorrect: true, correction: "She almost didn't recognise anybody in the crowded station.", explanation: "Avoid the double negative didn't ... nobody; use anybody after didn't." },
          { text: "The students were deeply moved by the documentary about ocean conservation.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l3-r6",
        options: [
          { text: "Because the deadline was extremely tight, the editors worked late.", incorrect: false },
          { text: "The dessert was a bit delicious, especially with warm vanilla sauce.", incorrect: true, correction: "The dessert was absolutely delicious, especially with warm vanilla sauce.", explanation: "Delicious is an extreme adjective, so do not modify it with a bit." },
          { text: "We could scarcely hear the guide over the sound of the waterfall.", incorrect: false },
          { text: "His handwriting is noticeably neater when he uses a fountain pen.", incorrect: false },
          { text: "The conference hall was totally silent as the keynote speaker began.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l3-r7",
        options: [
          { text: "The new tram line is very more convenient than taking two buses.", incorrect: true, correction: "The new tram line is much more convenient than taking two buses.", explanation: "Use much or far (not very) before a comparative like more convenient." },
          { text: "They were completely exhausted after climbing to the summit.", incorrect: false },
          { text: "The regional train is fairly reliable, even during autumn storms.", incorrect: false },
          { text: "Hardly anyone noticed the small typo on the back page.", incorrect: false },
          { text: "She speaks Portuguese quite fluently after living in Porto.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l3-r8",
        options: [
          { text: "The coastal path was slightly muddy after the overnight rain.", incorrect: false },
          { text: "Your explanation of the grammar rule was utterly clear.", incorrect: false },
          { text: "He can't scarcely lift that heavy oak desk by himself.", incorrect: true, correction: "He can scarcely lift that heavy oak desk by himself.", explanation: "Scarcely already has a negative meaning, so do not use can't with it." },
          { text: "Although the café was rather noisy, we managed to finish our notes.", incorrect: false },
          { text: "The volunteers were absolutely thrilled to see the garden finished.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l3-r9",
        options: [
          { text: "The battery was completely dead, so the torch would not switch on.", incorrect: false },
          { text: "She was extremely careful when carrying the antique glass tray.", incorrect: false },
          { text: "The second attempt was a little impossible without proper tools.", incorrect: true, correction: "The second attempt was totally impossible without proper tools.", explanation: "Impossible is non-gradable, so use totally or completely instead of a little." },
          { text: "The harbour looked remarkably peaceful under the early morning mist.", incorrect: false },
          { text: "We nearly missed the announcement because the speaker was quiet.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l3-r10",
        options: [
          { text: "The revised timetable is considerably clearer than the old chart.", incorrect: false },
          { text: "She barely had time to pack before the taxi arrived outside.", incorrect: false },
          { text: "The chocolate mousse was fairly terrible after the fridge broke.", incorrect: true, correction: "The chocolate mousse was completely ruined after the fridge broke.", explanation: "Terrible is an extreme adjective and does not naturally pair with fairly." },
          { text: "He was deeply grateful for the team's help during the move.", incorrect: false },
          { text: "The auditorium is large enough to hold three hundred guests.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle degree-adverb errors with comparatives, article order, past participles, and negatives.",
    items: [
      {
        id: "adverbs-adverbs-of-degree-l4-r1",
        options: [
          { text: "That was quite a bold decision for a newly founded studio.", incorrect: false },
          { text: "The committee's support for the proposal was greatly appreciated.", incorrect: false },
          { text: "The updated filtration system is much more reliable than the older unit.", incorrect: false },
          { text: "She came up with a quite clever solution to the scheduling conflict.", incorrect: true, correction: "She came up with quite a clever solution to the scheduling conflict.", explanation: "Put quite before the indefinite article a/an (quite a clever solution)." },
          { text: "Scarcely anyone in the audience expected the concert to end so early.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l4-r2",
        options: [
          { text: "The coastal route is far more scenic than the inland motorway.", incorrect: false },
          { text: "Your timely help with the archive was very appreciated by the staff.", incorrect: true, correction: "Your timely help with the archive was greatly appreciated by the staff.", explanation: "With past participles used passively like appreciated, use greatly or much rather than very." },
          { text: "He has rather a dry sense of humour that takes time to notice.", incorrect: false },
          { text: "We could hardly believe how quickly the stone wall was rebuilt.", incorrect: false },
          { text: "The manuscript is too fragile to display in direct sunlight.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l4-r3",
        options: [
          { text: "Scarcely nobody noticed that the clock tower had stopped at noon.", incorrect: true, correction: "Scarcely anybody noticed that the clock tower had stopped at noon.", explanation: "Scarcely is negative in meaning; pair it with anybody, not nobody." },
          { text: "The revised edition is considerably more thorough than the first printing.", incorrect: false },
          { text: "She was deeply disappointed to hear that the ferry had been cancelled.", incorrect: false },
          { text: "It is rather an unusual design for a rural railway station.", incorrect: false },
          { text: "Even after three revisions, the conclusion felt somewhat abrupt.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l4-r4",
        options: [
          { text: "The new acoustic panels made the studio noticeably quieter.", incorrect: false },
          { text: "He is widely admired for his calm judgement under pressure.", incorrect: false },
          { text: "The second prototype performed too much better than the original model.", incorrect: true, correction: "The second prototype performed much better than the original model.", explanation: "Do not use too before much better unless meaning excessively; use much better or far better." },
          { text: "There was barely enough daylight left to photograph the facade.", incorrect: false },
          { text: "They offered quite an encouraging summary of the quarterly results.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l4-r5",
        options: [
          { text: "The curator's detailed notes were much valued by visiting researchers.", incorrect: false },
          { text: "Although the climb was steep, it was nowhere near as exhausting as expected.", incorrect: false },
          { text: "We had a quite long wait at customs before our bags arrived.", incorrect: true, correction: "We had quite a long wait at customs before our bags arrived.", explanation: "Place quite before the indefinite article: quite a long wait." },
          { text: "The evidence was thoroughly compelling, leaving little room for doubt.", incorrect: false },
          { text: "She barely had any time to review the slides before going on stage.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l4-r6",
        options: [
          { text: "The bridge is far too narrow for two articulated lorries to pass.", incorrect: false },
          { text: "His careful preparation was very admired by everyone on the panel.", incorrect: true, correction: "His careful preparation was greatly admired by everyone on the panel.", explanation: "Use greatly or much (not very) with passive past participles such as admired." },
          { text: "The afternoon discussion was rather more productive than the morning session.", incorrect: false },
          { text: "Hardly any of the archival maps showed the old harbour wall.", incorrect: false },
          { text: "The restored theatre looks utterly magnificent under the stage lights.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l4-r7",
        options: [
          { text: "She couldn't hardly keep her eyes open after the overnight flight.", incorrect: true, correction: "She could hardly keep her eyes open after the overnight flight.", explanation: "Hardly is already negative, so do not combine it with couldn't." },
          { text: "The new software is significantly faster when exporting large files.", incorrect: false },
          { text: "That was quite an impressive achievement for a first-year student.", incorrect: false },
          { text: "The volunteers were deeply touched by the community's generosity.", incorrect: false },
          { text: "Although the instructions looked dense, they were surprisingly straightforward.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l4-r8",
        options: [
          { text: "The regional director seemed slightly reluctant to commit to a date.", incorrect: false },
          { text: "We are immensely grateful for the shelter provided during the storm.", incorrect: false },
          { text: "The revised budget is very more realistic than last year's estimate.", incorrect: true, correction: "The revised budget is far more realistic than last year's estimate.", explanation: "Do not use very before a comparative like more realistic; use far or much." },
          { text: "It was rather a sudden change of plan, yet everyone adapted smoothly.", incorrect: false },
          { text: "Barely a week passed before the roof repairs were completed.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l4-r9",
        options: [
          { text: "The orchestra's interpretation was extraordinarily sensitive and balanced.", incorrect: false },
          { text: "He has barely nothing left to pack before the moving van arrives.", incorrect: true, correction: "He has barely anything left to pack before the moving van arrives.", explanation: "Barely is negative in meaning, so use anything rather than nothing." },
          { text: "The coastal village was almost completely cut off by the winter snow.", incorrect: false },
          { text: "Her contribution to the textbook was widely recognised across the faculty.", incorrect: false },
          { text: "This lightweight alloy is a great deal stronger than standard aluminium.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-degree-l4-r10",
        options: [
          { text: "The autumn exhibition was vastly more popular than the spring show.", incorrect: false },
          { text: "They made quite a generous donation to the botanical conservatory.", incorrect: false },
          { text: "The delay in shipping was very regretted by the customer service team.", incorrect: true, correction: "The delay in shipping was deeply regretted by the customer service team.", explanation: "Use deeply or greatly (not very) before a passive past participle like regretted." },
          { text: "Scarcely had the concert ended when heavy rain began to fall.", incorrect: false },
          { text: "The translated manual is clear enough for technicians in every branch.", incorrect: false },
        ],
      },
    ],
  },
];
