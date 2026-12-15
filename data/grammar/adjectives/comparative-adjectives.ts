import type { MistakeLevel } from "@/data/grammar/types";

export const comparativeAdjectivesLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Compare two people or things using short -er adjectives and than.",
    items: [
      {
        id: "adjectives-comparative-adjectives-l1-r1",
        options: [
          { text: "My new phone is cheaper than my old one.", incorrect: false },
          { text: "This blue jacket is warmer than that grey coat.", incorrect: false },
          { text: "The morning train is faster than the evening bus.", incorrect: false },
          { text: "Her suitcase is more heavier than mine.", incorrect: true, correction: "Her suitcase is heavier than mine.", explanation: "Use -er (heavier) for short adjectives, not more and -er together." },
          { text: "Our street is quieter than the main road.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l1-r2",
        options: [
          { text: "Today is colder than yesterday.", incorrect: false },
          { text: "This coffee shop is bigger that the one near work.", incorrect: true, correction: "This coffee shop is bigger than the one near work.", explanation: "Use than after a comparative adjective to introduce the second thing." },
          { text: "The kitchen is brighter than the hallway.", incorrect: false },
          { text: "That wooden bench is longer than this chair.", incorrect: false },
          { text: "My brother is taller than my cousin.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l1-r3",
        options: [
          { text: "This math exercise is more easier than the last one.", incorrect: true, correction: "This math exercise is easier than the last one.", explanation: "Easy changes to easier. Do not add more before an -er comparative." },
          { text: "The river is deeper near the bridge.", incorrect: false },
          { text: "Your handwriting is neater than mine.", incorrect: false },
          { text: "The red apple is sweeter than the green one.", incorrect: false },
          { text: "Our new classroom is larger than the old room.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l1-r4",
        options: [
          { text: "The library is calmer than the student cafe.", incorrect: false },
          { text: "His backpack is lighter than your travel bag.", incorrect: false },
          { text: "This path is wide than the forest trail.", incorrect: true, correction: "This path is wider than the forest trail.", explanation: "Add -r to wide to form the comparative wider before than." },
          { text: "The second chapter is shorter than the first chapter.", incorrect: false },
          { text: "The lake looks cleaner after the rain.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l1-r5",
        options: [
          { text: "Summer days are longer than winter days.", incorrect: false },
          { text: "This metal spoon is stronger than the plastic one.", incorrect: false },
          { text: "The soup is hotter than the tea.", incorrect: false },
          { text: "The green towel is softer than the white one.", incorrect: false },
          { text: "My sister is more younger than me.", incorrect: true, correction: "My sister is younger than me.", explanation: "Use younger for a short adjective; do not add more." },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l1-r6",
        options: [
          { text: "The city centre is busier on Saturdays.", incorrect: false },
          { text: "This knife is sharper than the old one.", incorrect: false },
          { text: "That hotel is more nicer than the guesthouse.", incorrect: true, correction: "That hotel is nicer than the guesthouse.", explanation: "Use nicer on its own; do not combine more with -er." },
          { text: "The front seats are closer to the stage.", incorrect: false },
          { text: "Her dog is smaller than our neighbour's dog.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l1-r7",
        options: [
          { text: "This pillow is firm than the one on the sofa.", incorrect: true, correction: "This pillow is firmer than the one on the sofa.", explanation: "Add -er to short adjectives like firm when comparing two things." },
          { text: "The mountain air is fresher than the city air.", incorrect: false },
          { text: "My desk is tidier than it was last week.", incorrect: false },
          { text: "The new printer is louder than the old printer.", incorrect: false },
          { text: "His shoes are dirtier than mine after the walk.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l1-r8",
        options: [
          { text: "The express train is quicker than the local bus.", incorrect: false },
          { text: "This orange is juicier than the one we ate earlier.", incorrect: false },
          { text: "The upstairs bedroom is cooler than the attic.", incorrect: false },
          { text: "The silver watch is more thinner than the black watch.", incorrect: true, correction: "The silver watch is thinner than the black watch.", explanation: "Thin changes to thinner. Do not add more." },
          { text: "The new bridge is safer for cyclists.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l1-r9",
        options: [
          { text: "The afternoon lesson is shorter than the morning class.", incorrect: false },
          { text: "This armchair is higher that the dining chair.", incorrect: true, correction: "This armchair is higher than the dining chair.", explanation: "Use than, not that, after a comparative adjective." },
          { text: "My grandmother's garden is greener than ours.", incorrect: false },
          { text: "The dark bread is thicker than the white bread.", incorrect: false },
          { text: "This old bicycle is slower than yours.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l1-r10",
        options: [
          { text: "The glass bottle is heavier than the plastic cup.", incorrect: false },
          { text: "The hall is darker than the living room.", incorrect: false },
          { text: "This quiz is simpler than yesterday's test.", incorrect: false },
          { text: "Our new neighbour is friendlier than the previous one.", incorrect: false },
          { text: "This winter coat is more thicker than my autumn jacket.", incorrect: true, correction: "This winter coat is thicker than my autumn jacket.", explanation: "Use thicker without more for a one-syllable adjective." },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Check spelling rules, longer adjectives with more, and irregular comparatives.",
    items: [
      {
        id: "adjectives-comparative-adjectives-l2-r1",
        options: [
          { text: "The train is more comfortable than the overnight bus.", incorrect: false },
          { text: "This online course is more useful than the printed booklet.", incorrect: false },
          { text: "The museum tour was more interesting than we expected.", incorrect: false },
          { text: "That leather sofa is comfortabler than the wooden bench.", incorrect: true, correction: "That leather sofa is more comfortable than the wooden bench.", explanation: "Use more before long adjectives like comfortable instead of adding -er." },
          { text: "Her second presentation was clearer than the first one.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l2-r2",
        options: [
          { text: "This café is better than the one near the station.", incorrect: false },
          { text: "The weather is much worse today than it was on Monday.", incorrect: false },
          { text: "His new laptop is gooder than the computer he sold.", incorrect: true, correction: "His new laptop is better than the computer he sold.", explanation: "Good has an irregular comparative form: better." },
          { text: "Their new apartment is farther from the city centre.", incorrect: false },
          { text: "We have less free time this month because of exams.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l2-r3",
        options: [
          { text: "The second route is more expensive than the coastal road.", incorrect: false },
          { text: "The final chapter is difficulter than the opening unit.", incorrect: true, correction: "The final chapter is more difficult than the opening unit.", explanation: "Use more difficult for a three-syllable adjective, not -er." },
          { text: "She felt happier after hearing the good news.", incorrect: false },
          { text: "The downtown market is noisier on Sunday mornings.", incorrect: false },
          { text: "This dictionary is more helpful for advanced learners.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l2-r4",
        options: [
          { text: "Traffic on the highway is badder during the evening rush.", incorrect: true, correction: "Traffic on the highway is worse during the evening rush.", explanation: "Bad has an irregular comparative form: worse." },
          { text: "The blue jacket is more practical than the white coat.", incorrect: false },
          { text: "My new desk is wider than the table I used before.", incorrect: false },
          { text: "The quiet village seemed more peaceful than the port.", incorrect: false },
          { text: "His explanation was simpler than the textbook note.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l2-r5",
        options: [
          { text: "The gallery is more crowded today than it was on Tuesday.", incorrect: false },
          { text: "This electric kettle is more reliable than the old one.", incorrect: false },
          { text: "The southern beach is sunnier than the rocky bay.", incorrect: false },
          { text: "The new printer is more fast than the machine upstairs.", incorrect: true, correction: "The new printer is faster than the machine upstairs.", explanation: "Fast is a short one-syllable adjective, so its comparative is faster." },
          { text: "The updated map is easier to read in dim light.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l2-r6",
        options: [
          { text: "A direct flight is more convenient than taking two trains.", incorrect: false },
          { text: "The new software is more better than the previous version.", incorrect: true, correction: "The new software is better than the previous version.", explanation: "Better is already comparative; do not put more before it." },
          { text: "This woollen blanket is thicker than the cotton sheet.", incorrect: false },
          { text: "Her latest novel is more exciting than her first book.", incorrect: false },
          { text: "The park looks greener after two days of rain.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l2-r7",
        options: [
          { text: "The wooden cabin is cozier than the stone cottage.", incorrect: false },
          { text: "My cousin is more careful when driving in heavy fog.", incorrect: false },
          { text: "The second hotel was expensiver than the one we booked.", incorrect: true, correction: "The second hotel was more expensive than the one we booked.", explanation: "Use more before long adjectives like expensive." },
          { text: "The morning ferry is earlier than the afternoon boat.", incorrect: false },
          { text: "This armchair is softer than the office chair.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l2-r8",
        options: [
          { text: "The history lecture was more engaging than the seminar.", incorrect: false },
          { text: "The northern trail is steeper than the path by the lake.", incorrect: false },
          { text: "His cough sounded worser this morning than last night.", incorrect: true, correction: "His cough sounded worse this morning than last night.", explanation: "The comparative of bad is worse, never worser." },
          { text: "The glass vase is more fragile than the ceramic bowl.", incorrect: false },
          { text: "Our team felt more confident after the practice match.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l2-r9",
        options: [
          { text: "The new studio is bigger than the room we rented last year.", incorrect: false },
          { text: "The bakery across the street is popularer with students.", incorrect: true, correction: "The bakery across the street is more popular with students.", explanation: "Use more popular for a three-syllable adjective." },
          { text: "This laptop battery lasts longer than my old battery.", incorrect: false },
          { text: "Her handwriting became neater after she slowed down.", incorrect: false },
          { text: "The summer concert was more memorable than last year's show.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l2-r10",
        options: [
          { text: "The chemistry lab is more modern than the old biology room.", incorrect: false },
          { text: "The train station is farther from our house than the bus stop.", incorrect: false },
          { text: "This route is more dangerous during winter storms.", incorrect: false },
          { text: "The red suitcase is heavyer than the grey backpack.", incorrect: true, correction: "The red suitcase is heavier than the grey backpack.", explanation: "When an adjective ends in consonant + y, change y to i before adding -er." },
          { text: "The second draft of your essay is much clearer.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use equal comparisons (as ... as), lower comparisons (less ... than), and comparatives in longer sentences.",
    items: [
      {
        id: "adjectives-comparative-adjectives-l3-r1",
        options: [
          { text: "This canvas bag is as light as my hiking backpack.", incorrect: false },
          { text: "The blue meeting room is not as bright as the corner office.", incorrect: false },
          { text: "The sequel was less exciting than the first film we watched.", incorrect: false },
          { text: "The local train is as faster as the airport shuttle during midday.", incorrect: true, correction: "The local train is as fast as the airport shuttle during midday.", explanation: "Use the base adjective (fast) between as ... as, not the comparative form." },
          { text: "Although the new desk is narrower, it is more practical for the study.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l3-r2",
        options: [
          { text: "The wooden bridge is not as sturdy as the steel crossing.", incorrect: false },
          { text: "This tablet is less expensive than the laptop on the top shelf.", incorrect: false },
          { text: "Her new apartment is as spacious than the house she left behind.", incorrect: true, correction: "Her new apartment is as spacious as the house she left behind.", explanation: "Complete an equal comparison with as ... as, not as ... than." },
          { text: "Because the path was steeper than expected, we took several breaks.", incorrect: false },
          { text: "The second workshop proved more informative than the morning talk.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l3-r3",
        options: [
          { text: "This winter coat is less bulky than my old ski jacket.", incorrect: false },
          { text: "The evening ferry is usually not as crowded as the morning boat.", incorrect: false },
          { text: "Our new neighbours are just as friendly as the family who moved away.", incorrect: false },
          { text: "The second exam was less easier than the practice test we took on Friday.", incorrect: true, correction: "The second exam was less easy than the practice test we took on Friday.", explanation: "Use the base adjective after less (less easy), not a comparative form." },
          { text: "When the rain stopped, the air felt fresher than it had all week.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l3-r4",
        options: [
          { text: "The riverside trail is not as steeper as the mountain climb.", incorrect: true, correction: "The riverside trail is not as steep as the mountain climb.", explanation: "Use the base adjective (steep) in not as ... as comparisons." },
          { text: "This dictionary is more comprehensive than the pocket edition.", incorrect: false },
          { text: "Although the journey took longer, the coastal view was better.", incorrect: false },
          { text: "The acoustic guitar sounds softer than the electric keyboard.", incorrect: false },
          { text: "The new printer is less noisy than the machine we replaced.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l3-r5",
        options: [
          { text: "The library's third floor is as quiet as the reading room downstairs.", incorrect: false },
          { text: "This ceramic mug is not as fragile as the thin glass cup.", incorrect: false },
          { text: "Since the update, the calendar app has been more reliable than before.", incorrect: false },
          { text: "The grey armchair is less comfortable than the green sofa.", incorrect: false },
          { text: "His second speech was as more persuasive as the opening argument.", incorrect: true, correction: "His second speech was as persuasive as the opening argument.", explanation: "Do not use more inside an as ... as comparison; use the base adjective." },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l3-r6",
        options: [
          { text: "Even though the hotel is smaller, its rooms are brighter than the resort's.", incorrect: false },
          { text: "The autumn mornings are not as chilly as the early winter days.", incorrect: false },
          { text: "This solar lamp is lesser bright than the ceiling light in the hall.", incorrect: true, correction: "This solar lamp is less bright than the ceiling light in the hall.", explanation: "Use less + adjective + than for a lower degree, not lesser." },
          { text: "The new schedule is more flexible than the timetable we followed in spring.", incorrect: false },
          { text: "The train tickets were cheaper when we booked them two weeks ahead.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l3-r7",
        options: [
          { text: "The silver kettle boils water as quickly and stays as hot as the black one.", incorrect: false },
          { text: "This online guide is less detailed than the printed manual.", incorrect: false },
          { text: "The side street is not as wider as the avenue near the park.", incorrect: true, correction: "The side street is not as wide as the avenue near the park.", explanation: "Use the base adjective (wide) after not as, not wider." },
          { text: "Because the instructions were clearer, fewer students made mistakes.", incorrect: false },
          { text: "The updated policy is fairer to part-time employees than the old rule.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l3-r8",
        options: [
          { text: "The harbour looks more dramatic at dusk than it does at noon.", incorrect: false },
          { text: "This woollen scarf is as warm as the cashmere wrap in the window.", incorrect: false },
          { text: "The downtown branch is less convenient than the office near the station.", incorrect: false },
          { text: "The documentary was not as longer as the feature film we saw on Saturday.", incorrect: true, correction: "The documentary was not as long as the feature film we saw on Saturday.", explanation: "Use the base form long between not as ... as." },
          { text: "After the renovation, the lobby felt much more welcoming than before.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l3-r9",
        options: [
          { text: "The second route is longer, yet it is far less stressful than city traffic.", incorrect: false },
          { text: "This battery pack is not as heavy as the charger I carried last summer.", incorrect: false },
          { text: "The new curtains are as darker as the blinds in the conference room.", incorrect: true, correction: "The new curtains are as dark as the blinds in the conference room.", explanation: "Use the base adjective (dark) inside as ... as, not darker." },
          { text: "Her explanation was more concise than the summary in the report.", incorrect: false },
          { text: "The small café serves better espresso than the large chain next door.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l3-r10",
        options: [
          { text: "This linen shirt is less formal than the tailored blazer.", incorrect: false },
          { text: "The mountain road is not as busy as the coastal highway in July.", incorrect: false },
          { text: "The revised checklist is more thorough than the draft we reviewed yesterday.", incorrect: false },
          { text: "The wooden desk is as sturdier as the metal table in the studio.", incorrect: true, correction: "The wooden desk is as sturdy as the metal table in the studio.", explanation: "Use sturdy, not sturdier, in an as ... as comparison." },
          { text: "Because the weather turned worse, the ferry arrived later than scheduled.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle comparative errors in complex sentences, modifiers, and parallel structures.",
    items: [
      {
        id: "adjectives-comparative-adjectives-l4-r1",
        options: [
          { text: "Although the new route is slightly longer, it is much safer than the coastal road.", incorrect: false },
          { text: "Despite the higher price, the updated software proved far more reliable than the old version.", incorrect: false },
          { text: "The new electric bus is very quieter than the diesel vehicles it replaced.", incorrect: true, correction: "The new electric bus is much quieter than the diesel vehicles it replaced.", explanation: "Do not use very before a comparative adjective; use much, far, or a lot." },
          { text: "The earlier we submit the proposal, the sooner the committee can review it.", incorrect: false },
          { text: "Her revised analysis was considerably clearer than the initial summary.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l4-r2",
        options: [
          { text: "The more detailed the instructions are, the easier the assembly becomes.", incorrect: false },
          { text: "Even after the repairs, the east wing remained noticeably colder than the main hall.", incorrect: false },
          { text: "While the second candidate seemed more confident, the first applicant was better prepared.", incorrect: false },
          { text: "The new microscope is far more clearer than the instrument we used last semester.", incorrect: true, correction: "The new microscope is far clearer than the instrument we used last semester.", explanation: "Use far clearer without more; do not combine more with an -er comparative." },
          { text: "Living near the tram line is a lot more convenient than commuting by car.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l4-r3",
        options: [
          { text: "The older the manuscript is, the fragile its paper becomes in humid air.", incorrect: true, correction: "The older the manuscript is, the more fragile its paper becomes in humid air.", explanation: "In a parallel comparative (the + comparative, the + comparative), both clauses need comparative forms." },
          { text: "Because the deadline was tighter than usual, the editors worked late into the evening.", incorrect: false },
          { text: "The acoustic panels made the auditorium slightly quieter during rehearsals.", incorrect: false },
          { text: "This year's conference was no less informative than the summit held in Vienna.", incorrect: false },
          { text: "His argument sounded far more convincing once he added the survey data.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l4-r4",
        options: [
          { text: "The farther north we travelled, the more dramatic the coastline appeared.", incorrect: false },
          { text: "Compared with the prototype, the final model is significantly lighter and easier to fold.", incorrect: false },
          { text: "The updated manual is very more helpful for technicians working in the field.", incorrect: true, correction: "The updated manual is much more helpful for technicians working in the field.", explanation: "Use much or far to modify more helpful, not very." },
          { text: "Although the stone path looked narrower, it was actually steadier underfoot.", incorrect: false },
          { text: "The museum's autumn exhibition was much better attended than the spring show.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l4-r5",
        options: [
          { text: "The more complex the design is, the longest it takes to test every component.", incorrect: true, correction: "The more complex the design is, the longer it takes to test every component.", explanation: "Use the comparative longer, not the superlative longest, in a the ... the ... structure." },
          { text: "This synthetic fabric is a bit more durable than the untreated cotton.", incorrect: false },
          { text: "The winter winds along the ridge are far harsher than those in the valley.", incorrect: false },
          { text: "Once the glare was reduced, the monitor became noticeably easier on the eyes.", incorrect: false },
          { text: "Even with extra funding, the renovation proved more costly than anyone had forecast.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l4-r6",
        options: [
          { text: "The higher the altitude, the thinner the air feels during a steep climb.", incorrect: false },
          { text: "Her second novel is even more atmospheric than her award-winning debut.", incorrect: false },
          { text: "The regional train is slightly slower, yet it is far more comfortable than flying.", incorrect: false },
          { text: "After comparing both offers, we found the second contract much more fairer for freelancers.", incorrect: true, correction: "After comparing both offers, we found the second contract much fairer for freelancers.", explanation: "Fair forms its comparative with -er (fairer), so do not add more." },
          { text: "The refurbished library is no less welcoming than the historic reading room.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l4-r7",
        options: [
          { text: "Because the soil was drier than normal, the gardeners watered the beds twice a day.", incorrect: false },
          { text: "The new encryption method is considerably stronger than the legacy standard.", incorrect: false },
          { text: "The more patient you are with beginners, the confident they feel when speaking.", incorrect: true, correction: "The more patient you are with beginners, the more confident they feel when speaking.", explanation: "Use the comparative more confident in the second half of a the ... the ... sentence." },
          { text: "Although the studio apartment is less spacious, its balcony offers a wider view.", incorrect: false },
          { text: "The afternoon session turned out to be far livelier than the morning briefing.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l4-r8",
        options: [
          { text: "The new filtration system made the tap water noticeably cleaner than before.", incorrect: false },
          { text: "The closer we examined the painting, the more intricate the brushwork seemed.", incorrect: false },
          { text: "Despite its compact size, the portable speaker is much louder than the older unit.", incorrect: false },
          { text: "The coastal ferry is very faster when the sea is calm in early summer.", incorrect: true, correction: "The coastal ferry is much faster when the sea is calm in early summer.", explanation: "Do not modify a comparative adjective with very; use much, far, or a lot." },
          { text: "For long-distance commuters, the express line is far more practical than driving.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l4-r9",
        options: [
          { text: "The more consistent your practice routine is, the steadier your progress will be.", incorrect: false },
          { text: "Compared with last quarter, our delivery times are slightly faster across all regions.", incorrect: false },
          { text: "This ceramic coating is far more resistant to heat than standard paint.", incorrect: false },
          { text: "The revised policy is much more simpler to follow than the previous guidelines.", incorrect: true, correction: "The revised policy is much simpler to follow than the previous guidelines.", explanation: "Simpler is already comparative; do not add more before it." },
          { text: "Even in heavy rain, the new tyres felt a lot safer on sharp bends.", incorrect: false },
        ],
      },
      {
        id: "adjectives-comparative-adjectives-l4-r10",
        options: [
          { text: "The less cluttered the workspace is, the easier it is to focus on complex tasks.", incorrect: false },
          { text: "Although the mountain pass is steeper, the scenery is far more rewarding.", incorrect: false },
          { text: "The updated translation is considerably more accurate than the earlier draft.", incorrect: false },
          { text: "After the acoustic upgrade, the studio became much quieter than the control room.", incorrect: false },
          { text: "The broader the survey sample, the most reliable the final conclusions become.", incorrect: true, correction: "The broader the survey sample, the more reliable the final conclusions become.", explanation: "Use the comparative more reliable, not the superlative most reliable, in a the ... the ... structure." },
        ],
      },
    ],
  },
];
