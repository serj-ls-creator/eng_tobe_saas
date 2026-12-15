import type { MistakeLevel } from "@/data/grammar/types";

export const tooEnoughLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Put too before an adjective and enough after an adjective or before a noun.",
    items: [
      {
        id: "adjectives-too-enough-l1-r1",
        options: [
          { text: "The coffee is too hot to drink right now.", incorrect: false },
          { text: "We have enough time to catch the bus.", incorrect: false },
          { text: "The living room is warm enough for everyone.", incorrect: false },
          { text: "This small bedroom is not enough big for two desks.", incorrect: true, correction: "This small bedroom is not big enough for two desks.", explanation: "Put enough after an adjective (big enough), not before it." },
          { text: "These winter shoes are too tight for me.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l1-r2",
        options: [
          { text: "We have chairs enough for all the guests.", incorrect: true, correction: "We have enough chairs for all the guests.", explanation: "Put enough before a noun (enough chairs), not after it." },
          { text: "The soup is not warm enough yet.", incorrect: false },
          { text: "That blue suitcase is too heavy.", incorrect: false },
          { text: "She is old enough to ride a bicycle alone.", incorrect: false },
          { text: "The music in the hall is too loud.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l1-r3",
        options: [
          { text: "The water in the pool is clean enough today.", incorrect: false },
          { text: "There is enough milk in the fridge for breakfast.", incorrect: false },
          { text: "My new coat is too long for my little sister.", incorrect: false },
          { text: "The weather is too much cold for a picnic.", incorrect: true, correction: "The weather is too cold for a picnic.", explanation: "Use too (not too much) directly before an adjective like cold." },
          { text: "He did not walk fast enough to catch the train.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l1-r4",
        options: [
          { text: "The street is enough wide for two buses.", incorrect: true, correction: "The street is wide enough for two buses.", explanation: "Enough comes after an adjective (wide enough)." },
          { text: "I am too tired to watch a film tonight.", incorrect: false },
          { text: "They do not have enough plates on the table.", incorrect: false },
          { text: "This grammar book is clear enough for beginners.", incorrect: false },
          { text: "The tea is too sweet for my taste.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l1-r5",
        options: [
          { text: "The library is quiet enough for studying.", incorrect: false },
          { text: "We do not have enough bread for sandwiches.", incorrect: false },
          { text: "This mountain path is too steep for cyclists.", incorrect: false },
          { text: "The kitchen is bright enough in the morning.", incorrect: false },
          { text: "The box is heavy too for one person.", incorrect: true, correction: "The box is too heavy for one person.", explanation: "Put too before the adjective (too heavy), not after it." },
        ],
      },
      {
        id: "adjectives-too-enough-l1-r6",
        options: [
          { text: "He speaks clearly enough for everyone in the room.", incorrect: false },
          { text: "Do we have money enough for three tickets?", incorrect: true, correction: "Do we have enough money for three tickets?", explanation: "Put enough before a noun (enough money)." },
          { text: "The train was too crowded this morning.", incorrect: false },
          { text: "This jacket is not thick enough for January.", incorrect: false },
          { text: "The apples are ripe enough to pick now.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l1-r7",
        options: [
          { text: "This quiz is enough easy for the first week.", incorrect: true, correction: "This quiz is easy enough for the first week.", explanation: "Enough comes after an adjective (easy enough)." },
          { text: "The shop is too far from our hotel.", incorrect: false },
          { text: "We have enough notebooks for the whole class.", incorrect: false },
          { text: "The lamp is not bright enough for reading.", incorrect: false },
          { text: "That wooden bench is too wet after the rain.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l1-r8",
        options: [
          { text: "The soup is hot enough to serve now.", incorrect: false },
          { text: "She is too young to drive a car.", incorrect: false },
          { text: "There are enough seats near the window.", incorrect: false },
          { text: "This sweater is too much small for my brother.", incorrect: true, correction: "This sweater is too small for my brother.", explanation: "Use too, not too much, before an adjective." },
          { text: "The garden is not big enough for a football match.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l1-r9",
        options: [
          { text: "The morning bus was too slow today.", incorrect: false },
          { text: "We have time enough to finish the exercise.", incorrect: true, correction: "We have enough time to finish the exercise.", explanation: "Put enough before a noun (enough time)." },
          { text: "This blanket is soft enough for the baby.", incorrect: false },
          { text: "The hallway is too dark without the ceiling light.", incorrect: false },
          { text: "He is strong enough to move the armchair.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l1-r10",
        options: [
          { text: "The water is warm enough for a swim.", incorrect: false },
          { text: "I do not have enough coins for the parking machine.", incorrect: false },
          { text: "This table is too narrow for six people.", incorrect: false },
          { text: "The film was not enough interesting to finish.", incorrect: true, correction: "The film was not interesting enough to finish.", explanation: "Put enough after the adjective (interesting enough)." },
          { text: "The bags are too full to zip shut.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use too much, too many, and to + verb results with too and enough.",
    items: [
      {
        id: "adjectives-too-enough-l2-r1",
        options: [
          { text: "There is too much noise in the street outside.", incorrect: false },
          { text: "The bag is too heavy to carry up the stairs.", incorrect: false },
          { text: "She is old enough to travel by train alone.", incorrect: false },
          { text: "There are too much people in this small lift.", incorrect: true, correction: "There are too many people in this small lift.", explanation: "Use too many with plural countable nouns like people." },
          { text: "We have enough time to check our answers.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l2-r2",
        options: [
          { text: "There are too many cars parked along the narrow lane.", incorrect: false },
          { text: "He is enough tall to reach the top shelf.", incorrect: true, correction: "He is tall enough to reach the top shelf.", explanation: "Put enough after the adjective (tall enough) before to + verb." },
          { text: "You put too much salt in the vegetable soup.", incorrect: false },
          { text: "The instructions are clear enough to follow without help.", incorrect: false },
          { text: "I am too sleepy to drive home tonight.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l2-r3",
        options: [
          { text: "The ice is not thick enough to skate on safely.", incorrect: false },
          { text: "She drank too much coffee before going to bed.", incorrect: false },
          { text: "The coffee is too hot to drink right away.", incorrect: false },
          { text: "There is too many traffic on the bridge this morning.", incorrect: true, correction: "There is too much traffic on the bridge this morning.", explanation: "Traffic is uncountable, so use too much instead of too many." },
          { text: "Do we have enough forks for twelve guests?", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l2-r4",
        options: [
          { text: "He was too tired to walking all the way back.", incorrect: true, correction: "He was too tired to walk all the way back.", explanation: "Use to + base verb (to walk) after too + adjective." },
          { text: "We bought too many apples for a single pie.", incorrect: false },
          { text: "The room is bright enough to paint portraits in.", incorrect: false },
          { text: "There is too much sugar in this bottled juice.", incorrect: false },
          { text: "They arrived early enough to get front-row seats.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l2-r5",
        options: [
          { text: "The suitcase is light enough to lift with one hand.", incorrect: false },
          { text: "There are too many mistakes in this first draft.", incorrect: false },
          { text: "The weather was too cold to sit on the balcony.", incorrect: false },
          { text: "We had too many homework to finish in one evening.", incorrect: true, correction: "We had too much homework to finish in one evening.", explanation: "Homework is uncountable, so use too much instead of too many." },
          { text: "She did not speak loudly enough to be heard at the back.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l2-r6",
        options: [
          { text: "The museum is too far to visit before lunch.", incorrect: false },
          { text: "Is the water warm enough to wash the dishes?", incorrect: false },
          { text: "There are too much chairs around this small table.", incorrect: true, correction: "There are too many chairs around this small table.", explanation: "Chairs is a plural countable noun, so use too many." },
          { text: "He spent too much money on souvenirs at the airport.", incorrect: false },
          { text: "The rope is strong enough to hold the heavy swing.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l2-r7",
        options: [
          { text: "This knife is not enough sharp to cut thick bread.", incorrect: true, correction: "This knife is not sharp enough to cut thick bread.", explanation: "Put enough after the adjective (sharp enough)." },
          { text: "There were too many people waiting at the ticket desk.", incorrect: false },
          { text: "The river is too deep to cross on foot.", incorrect: false },
          { text: "She has enough experience to lead the morning workshop.", incorrect: false },
          { text: "There is too much dust on the top bookcase.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l2-r8",
        options: [
          { text: "The train was too crowded to find an empty seat.", incorrect: false },
          { text: "We did not bring enough warm clothes for the mountain trip.", incorrect: false },
          { text: "You added too many water to the cake mixture.", incorrect: true, correction: "You added too much water to the cake mixture.", explanation: "Water is uncountable, so use too much instead of too many." },
          { text: "The garden is large enough to plant three apple trees.", incorrect: false },
          { text: "He is too busy to answer private messages today.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l2-r9",
        options: [
          { text: "Are you warm enough to sit near the open window?", incorrect: false },
          { text: "There are too much boxes in the narrow hallway.", incorrect: true, correction: "There are too many boxes in the narrow hallway.", explanation: "Boxes is a plural countable noun, so use too many." },
          { text: "The fog was too thick to see the harbour lights.", incorrect: false },
          { text: "She has enough patience to teach young children.", incorrect: false },
          { text: "We spent too much time looking for the wrong street.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l2-r10",
        options: [
          { text: "The ladder is tall enough to reach the attic window.", incorrect: false },
          { text: "There are too many emails in my inbox this Monday.", incorrect: false },
          { text: "The parcel is too large to fit inside the letterbox.", incorrect: false },
          { text: "He did not study hard enough to pass the final test.", incorrect: false },
          { text: "This sofa is too heavy for lifting without help.", incorrect: true, correction: "This sofa is too heavy to lift without help.", explanation: "Use to + base verb (to lift) after too + adjective, not for + -ing." },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use for + person before to + verb and distinguish too from very in longer sentences.",
    items: [
      {
        id: "adjectives-too-enough-l3-r1",
        options: [
          { text: "The final question was too difficult for me to answer in five minutes.", incorrect: false },
          { text: "The lake water is warm enough for the children to swim in safely.", incorrect: false },
          { text: "Although the room is small, it is bright enough for two designers to share.", incorrect: false },
          { text: "The coffee was too hot for me to drink it right away.", incorrect: true, correction: "The coffee was too hot for me to drink right away.", explanation: "Do not add an extra object pronoun (it) at the end when the subject (the coffee) is already the object of drink." },
          { text: "Because the concert was very exciting, everyone stayed until the end.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l3-r2",
        options: [
          { text: "The wooden crate was too heavy for the two movers to carry upstairs.", incorrect: false },
          { text: "The instructions were clear enough for new volunteers to follow easily.", incorrect: false },
          { text: "The museum tour was too wonderful, so we recommended it to all our friends.", incorrect: true, correction: "The museum tour was very wonderful, so we recommended it to all our friends.", explanation: "Too usually expresses a negative excess; use very (or really) for a positive result." },
          { text: "Since the train was not fast enough to arrive on time, we missed the ferry.", incorrect: false },
          { text: "There was too much luggage for one taxi to fit in the boot.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l3-r3",
        options: [
          { text: "Even with a map, the old town was too confusing for tourists to navigate.", incorrect: false },
          { text: "The print on the medicine bottle is not large enough for my grandfather to read.", incorrect: false },
          { text: "This woollen coat is too warm for wearing it in the middle of July.", incorrect: true, correction: "This woollen coat is too warm to wear in the middle of July.", explanation: "Use to + verb (to wear) without an extra object pronoun it." },
          { text: "We had enough spare chairs for every visitor to sit comfortably.", incorrect: false },
          { text: "Because the speaker spoke very clearly, everyone understood the main point.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l3-r4",
        options: [
          { text: "The mountain trail was too steep for inexperienced hikers to climb it safely.", incorrect: true, correction: "The mountain trail was too steep for inexperienced hikers to climb safely.", explanation: "Omit the redundant pronoun it because the mountain trail is already the subject." },
          { text: "The studio is quiet enough for musicians to record acoustic tracks.", incorrect: false },
          { text: "Although the recipe looked complicated, it was simple enough for beginners to try.", incorrect: false },
          { text: "There were too many applicants for the small office to interview in one day.", incorrect: false },
          { text: "The sunset over the harbour was very beautiful, so we took several photos.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l3-r5",
        options: [
          { text: "The shelf was too high for the shorter students to reach without a step.", incorrect: false },
          { text: "The soup had cooled down enough for the toddler to eat safely.", incorrect: false },
          { text: "Because the hotel staff were too friendly, we felt welcome from the first day.", incorrect: true, correction: "Because the hotel staff were very friendly, we felt welcome from the first day.", explanation: "Use very instead of too when describing a positive quality." },
          { text: "We did not have enough funding to repair both bridges before winter.", incorrect: false },
          { text: "The fog became too dense for the coastal ferry to leave the port.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l3-r6",
        options: [
          { text: "The suitcase was light enough for her to carry up to the third floor.", incorrect: false },
          { text: "Although the explanation was brief, it was detailed enough for us to start.", incorrect: false },
          { text: "That locked drawer is too small to store all the folders in it.", incorrect: true, correction: "That locked drawer is too small to store all the folders in.", explanation: "Do not add it after in when that locked drawer is already the subject." },
          { text: "There is too much noise in the café for anyone to hear a phone call.", incorrect: false },
          { text: "The mountain air was very fresh, which helped everyone sleep well.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l3-r7",
        options: [
          { text: "The locked gate was too tall for the stray dog to jump over it.", incorrect: true, correction: "The locked gate was too tall for the stray dog to jump over.", explanation: "Omit it after jump over because the locked gate is already the subject." },
          { text: "The deadline was too tight for the design team to test every page.", incorrect: false },
          { text: "This electric kettle boils water fast enough for us to make tea between meetings.", incorrect: false },
          { text: "She felt very relieved when the missing parcel arrived before noon.", incorrect: false },
          { text: "There were too many cars on the coastal road to drive at normal speed.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l3-r8",
        options: [
          { text: "The acoustic panels made the hall quiet enough for the choir to rehearse.", incorrect: false },
          { text: "The essay topic was too broad for a student to cover in two pages.", incorrect: false },
          { text: "Because the park was too peaceful, we decided to spend the whole afternoon there.", incorrect: true, correction: "Because the park was very peaceful, we decided to spend the whole afternoon there.", explanation: "Use very for a positive description; too implies an unwanted excess." },
          { text: "We brought enough bottled water for the whole group to last until dusk.", incorrect: false },
          { text: "The wind was too strong for the small sailboats to leave the bay.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l3-r9",
        options: [
          { text: "The old bridge is not sturdy enough for heavy delivery trucks to cross.", incorrect: false },
          { text: "The tea was too bitter for the children to finish it.", incorrect: true, correction: "The tea was too bitter for the children to finish.", explanation: "Omit it after finish because the tea is already the subject." },
          { text: "Although the climb was long, the path was wide enough for two hikers to walk side by side.", incorrect: false },
          { text: "The instructions were very helpful, so nobody made a mistake.", incorrect: false },
          { text: "There was too much frost on the windscreen for us to see clearly.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l3-r10",
        options: [
          { text: "The library's third floor is quiet enough for researchers to focus all day.", incorrect: false },
          { text: "The puzzle was too tricky for my little cousin to solve on his own.", incorrect: false },
          { text: "Because the weather is very mild today, we can eat lunch in the garden.", incorrect: false },
          { text: "The armchair was not comfortable enough for me to sit in it for three hours.", incorrect: true, correction: "The armchair was not comfortable enough for me to sit in for three hours.", explanation: "Do not add it after sit in when the armchair is already the subject." },
          { text: "There were too many footnotes in the article for casual readers to enjoy.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle errors with too + adjective + a/an + noun, modifiers, and complex infinitive clauses.",
    items: [
      {
        id: "adjectives-too-enough-l4-r1",
        options: [
          { text: "Crossing the swollen river without a guide would be too big a risk to take.", incorrect: false },
          { text: "The revised proposal is far too expensive for the local council to fund this year.", incorrect: false },
          { text: "Building a railway across the marsh proved a too difficult project to complete on budget.", incorrect: true, correction: "Building a railway across the marsh proved too difficult a project to complete on budget.", explanation: "Use too + adjective + a/an + singular noun (too difficult a project), not a + too + adjective." },
          { text: "Although the studio is modest, it is more than large enough for our small team.", incorrect: false },
          { text: "The committee had too much conflicting information to reach a quick decision.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l4-r2",
        options: [
          { text: "The mountain pass is much too narrow for tour coaches to navigate safely.", incorrect: false },
          { text: "She is experienced enough to spot a flaw in the contract within minutes.", incorrect: false },
          { text: "The antique clock is very too fragile for anyone to move without padded crates.", incorrect: true, correction: "The antique clock is far too fragile for anyone to move without padded crates.", explanation: "Do not use very before too; use far too, much too, or a bit too." },
          { text: "The report contained far too many technical acronyms for general readers to follow.", incorrect: false },
          { text: "Even after the repairs, the attic was not quite warm enough to use as a study.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l4-r3",
        options: [
          { text: "That wooden bridge is a too narrow crossing for modern agricultural machinery.", incorrect: true, correction: "That wooden bridge is too narrow a crossing for modern agricultural machinery.", explanation: "Put the indefinite article after the adjective: too narrow a crossing." },
          { text: "We had more than enough time between flights to collect our luggage calmly.", incorrect: false },
          { text: "The acoustic treatment was not effective enough to block out street noise completely.", incorrect: false },
          { text: "Despite the urgent deadline, the editors refused to rush too complex an analysis.", incorrect: false },
          { text: "There is far too much equipment stored in that tiny corridor.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l4-r4",
        options: [
          { text: "The evidence was strong enough to persuade even the most sceptical panel members.", incorrect: false },
          { text: "Carrying all three crates at once would be too heavy a load for one person.", incorrect: false },
          { text: "Although the instructions were clear, the upper shelves were too high for the volunteers to reach them.", incorrect: true, correction: "Although the instructions were clear, the upper shelves were too high for the volunteers to reach.", explanation: "Do not add them after reach when the upper shelves is already the subject." },
          { text: "The second draft is a bit too wordy to fit onto a single summary page.", incorrect: false },
          { text: "They received too much contradictory advice from competing consultants.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l4-r5",
        options: [
          { text: "The winter storm caused far too much damage for repairs to finish before spring.", incorrect: false },
          { text: "He is astute enough to recognise when a timetable is overly optimistic.", incorrect: false },
          { text: "The manuscript's ink was very too faded for the scanner to capture every line.", incorrect: true, correction: "The manuscript's ink was much too faded for the scanner to capture every line.", explanation: "Use much too or far too, never very too." },
          { text: "Asking every resident to relocate at short notice was too steep a demand.", incorrect: false },
          { text: "The harbour entrance is not wide enough for large cargo vessels to enter at low tide.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l4-r6",
        options: [
          { text: "The audit revealed too many minor discrepancies for the report to be signed immediately.", incorrect: false },
          { text: "Leaving the laboratory unlocked overnight is too serious a mistake to overlook.", incorrect: false },
          { text: "The new software is not intuitive enough for first-time users to learn it without a guide.", incorrect: true, correction: "The new software is not intuitive enough for first-time users to learn without a guide.", explanation: "Omit it after learn because the new software is already the subject." },
          { text: "There was more than enough daylight left for the photographers to finish the shoot.", incorrect: false },
          { text: "The northern ridge is a little too exposed for beginners to camp on in October.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l4-r7",
        options: [
          { text: "Launching the service without offline support would be a too risky move for a small team.", incorrect: true, correction: "Launching the service without offline support would be too risky a move for a small team.", explanation: "Use too + adjective + a/an + noun: too risky a move." },
          { text: "The water pressure is not quite strong enough to reach the top-floor apartments.", incorrect: false },
          { text: "Far too many passengers arrived without printed tickets, delaying departure.", incorrect: false },
          { text: "The curator's notes were detailed enough for visiting scholars to verify every date.", incorrect: false },
          { text: "We carried too much luggage up the steep cobblestones to move quickly.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l4-r8",
        options: [
          { text: "The legal summary was far too dense for non-specialists to digest in one sitting.", incorrect: false },
          { text: "That coastal path is too steep a climb for anyone wearing smooth-soled shoes.", incorrect: false },
          { text: "The hall's ventilation was not good enough for fifty people to work in it comfortably.", incorrect: true, correction: "The hall's ventilation was not good enough for fifty people to work comfortably.", explanation: "Do not add in it after work when the hall's ventilation (not the hall itself) is the subject." },
          { text: "She spoke calmly enough to reassure everyone during the unexpected power cut.", incorrect: false },
          { text: "There is too much uncertainty in the forecast to schedule an outdoor ceremony.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l4-r9",
        options: [
          { text: "The committee's schedule is much too tight to add another regional workshop.", incorrect: false },
          { text: "He had enough foresight to back up every archive before the server upgrade.", incorrect: false },
          { text: "This encrypted drive is very too small to store the entire video library.", incorrect: true, correction: "This encrypted drive is far too small to store the entire video library.", explanation: "Never place very before too; use far too or much too." },
          { text: "Offering free repairs for five years proved too generous a promise for the startup.", incorrect: false },
          { text: "The translated novel reads smoothly enough to feel as though it were written in English.", incorrect: false },
        ],
      },
      {
        id: "adjectives-too-enough-l4-r10",
        options: [
          { text: "The museum's new wing is spacious enough to host two international exhibitions at once.", incorrect: false },
          { text: "There were far too many unverified claims in the draft for the journal to publish.", incorrect: false },
          { text: "Accepting an unreviewed contract at midnight would be too hasty a decision.", incorrect: false },
          { text: "The mountain road was not clear enough for the supply truck to drive up it before noon.", incorrect: true, correction: "The mountain road was not clear enough for the supply truck to drive up before noon.", explanation: "Omit it after drive up because the mountain road is already the subject." },
          { text: "Although the task was demanding, the interns were well prepared enough to handle it.", incorrect: false },
        ],
      },
    ],
  },
];
