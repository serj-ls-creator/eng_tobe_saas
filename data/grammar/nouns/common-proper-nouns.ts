import type { MistakeLevel } from "@/data/grammar/types";

export const commonProperNounsLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Capitalize names of people, countries, cities, days, months, and languages.",
    items: [
      {
        id: "nouns-common-proper-nouns-l1-r1",
        options: [
          { text: "My cousin lives in Canada.", incorrect: false },
          { text: "We study English on Mondays.", incorrect: false },
          { text: "Our course starts in September.", incorrect: false },
          { text: "I live in a small town in france.", incorrect: true, correction: "I live in a small town in France.", explanation: "Capitalize country names such as France." },
          { text: "He speaks Spanish and Arabic.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l1-r2",
        options: [
          { text: "We have english class at nine.", incorrect: true, correction: "We have English class at nine.", explanation: "Always capitalize language names like English." },
          { text: "The museum in London is free today.", incorrect: false },
          { text: "Her birthday is in October.", incorrect: false },
          { text: "Daniel bought a new bicycle yesterday.", incorrect: false },
          { text: "Our train arrives on Friday morning.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l1-r3",
        options: [
          { text: "Ms Green teaches music at our school.", incorrect: false },
          { text: "They visited Rome last summer.", incorrect: false },
          { text: "The shop is closed on tuesday.", incorrect: true, correction: "The shop is closed on Tuesday.", explanation: "Capitalize the days of the week." },
          { text: "I bought a warm coat for winter.", incorrect: false },
          { text: "She is reading a book about Japan.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l1-r4",
        options: [
          { text: "My friend anna works at a bakery.", incorrect: true, correction: "My friend Anna works at a bakery.", explanation: "Capitalize people's first names." },
          { text: "We are flying to Madrid next week.", incorrect: false },
          { text: "January is the coldest month here.", incorrect: false },
          { text: "He writes notes in a blue notebook.", incorrect: false },
          { text: "The library is open on Saturdays.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l1-r5",
        options: [
          { text: "She speaks French very well.", incorrect: false },
          { text: "Our neighbours come from Brazil.", incorrect: false },
          { text: "The concert is on Wednesday evening.", incorrect: false },
          { text: "They planted three trees in the garden.", incorrect: false },
          { text: "My uncle moved to berlin last year.", incorrect: true, correction: "My uncle moved to Berlin last year.", explanation: "Capitalize city names such as Berlin." },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l1-r6",
        options: [
          { text: "We met at a café in Paris.", incorrect: false },
          { text: "The school holiday begins in august.", incorrect: true, correction: "The school holiday begins in August.", explanation: "Capitalize the names of months." },
          { text: "Liam carries a heavy backpack to school.", incorrect: false },
          { text: "She is learning Italian this term.", incorrect: false },
          { text: "Sunday is my favourite day to rest.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l1-r7",
        options: [
          { text: "He speaks german with his grandparents.", incorrect: true, correction: "He speaks German with his grandparents.", explanation: "Capitalize languages and nationalities such as German." },
          { text: "The river flows past an old bridge.", incorrect: false },
          { text: "Our flight leaves from Dublin at noon.", incorrect: false },
          { text: "April often brings warm rain.", incorrect: false },
          { text: "Tom left his umbrella on the bus.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l1-r8",
        options: [
          { text: "We saw a great film on Thursday.", incorrect: false },
          { text: "My aunt lives near Lisbon.", incorrect: false },
          { text: "I ordered a cup of hot tea.", incorrect: false },
          { text: "They visited Egypt in november.", incorrect: true, correction: "They visited Egypt in November.", explanation: "Capitalize month names like November." },
          { text: "Emma is studying Japanese after work.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l1-r9",
        options: [
          { text: "The train to Vienna leaves at six.", incorrect: false },
          { text: "We have a team meeting every monday.", incorrect: true, correction: "We have a team meeting every Monday.", explanation: "Capitalize days of the week such as Monday." },
          { text: "My brother bought a wooden desk.", incorrect: false },
          { text: "She comes from a coastal town in Greece.", incorrect: false },
          { text: "December is usually quite busy here.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l1-r10",
        options: [
          { text: "They speak Portuguese in Portugal.", incorrect: false },
          { text: "Our teacher is Mr Brown.", incorrect: false },
          { text: "I read the newspaper every morning.", incorrect: false },
          { text: "She is planning a trip to norway.", incorrect: true, correction: "She is planning a trip to Norway.", explanation: "Capitalize country names like Norway." },
          { text: "The market is busy on Fridays.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Keep common nouns, seasons, and general family words lowercase.",
    items: [
      {
        id: "nouns-common-proper-nouns-l2-r1",
        options: [
          { text: "My sister is a doctor at a local clinic.", incorrect: false },
          { text: "I love spring because the park turns green.", incorrect: false },
          { text: "He bought a new phone yesterday.", incorrect: false },
          { text: "My Brother works in an office near the station.", incorrect: true, correction: "My brother works in an office near the station.", explanation: "Family words like brother are common nouns and stay lowercase after my." },
          { text: "We visited the British Museum on Saturday.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l2-r2",
        options: [
          { text: "Every Summer, we rent a small cabin by the lake.", incorrect: true, correction: "Every summer, we rent a small cabin by the lake.", explanation: "Seasons such as summer are common nouns and are normally lowercase." },
          { text: "Dr Patel works at Green Street Clinic.", incorrect: false },
          { text: "The river near our village is very clean.", incorrect: false },
          { text: "She speaks both Turkish and English.", incorrect: false },
          { text: "Our cousin arrived from Toronto in May.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l2-r3",
        options: [
          { text: "They walked through Central Park before lunch.", incorrect: false },
          { text: "My doctor works at a clinic downtown.", incorrect: false },
          { text: "She left her Laptop on the kitchen table.", incorrect: true, correction: "She left her laptop on the kitchen table.", explanation: "Laptop is an ordinary common noun and should not be capitalized." },
          { text: "Autumn is my favourite season for hiking.", incorrect: false },
          { text: "We crossed the border into Poland on Tuesday.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l2-r4",
        options: [
          { text: "Her Cousin invited us to dinner on Sunday.", incorrect: true, correction: "Her cousin invited us to dinner on Sunday.", explanation: "Do not capitalize general family nouns like cousin." },
          { text: "The Pacific Ocean is the largest ocean on Earth.", incorrect: false },
          { text: "I need to buy a new dictionary for class.", incorrect: false },
          { text: "He enjoys skiing in winter.", incorrect: false },
          { text: "Our class read The Hobbit last term.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l2-r5",
        options: [
          { text: "The bakery on Oak Street opens at seven.", incorrect: false },
          { text: "My grandmother grows tomatoes in summer.", incorrect: false },
          { text: "We took a ferry across the bay.", incorrect: false },
          { text: "The students visited a modern library in Leeds.", incorrect: false },
          { text: "There is a tall Mountain behind our town.", incorrect: true, correction: "There is a tall mountain behind our town.", explanation: "Mountain is a common noun unless it is part of a specific name like Mount Fuji." },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l2-r6",
        options: [
          { text: "Professor Lee gave an interesting lecture.", incorrect: false },
          { text: "The weather is usually mild in Spring.", incorrect: true, correction: "The weather is usually mild in spring.", explanation: "Seasons like spring are not proper nouns in English." },
          { text: "My uncle drives a silver van.", incorrect: false },
          { text: "They celebrate New Year's Day with their family.", incorrect: false },
          { text: "She bought two tickets for the concert.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l2-r7",
        options: [
          { text: "The Teacher asked everyone to open their books.", incorrect: true, correction: "The teacher asked everyone to open their books.", explanation: "General job nouns like teacher are common nouns and stay lowercase." },
          { text: "We sailed down the Thames on a sunny afternoon.", incorrect: false },
          { text: "His mother speaks Korean fluently.", incorrect: false },
          { text: "In winter, the days are much shorter.", incorrect: false },
          { text: "Let's meet at the café on Friday.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l2-r8",
        options: [
          { text: "She works as an engineer in Oslo.", incorrect: false },
          { text: "My father reads the news every evening.", incorrect: false },
          { text: "We saw a quiet Village beside the forest.", incorrect: true, correction: "We saw a quiet village beside the forest.", explanation: "Village is a common noun, so keep it lowercase." },
          { text: "The art gallery is closed on Mondays.", incorrect: false },
          { text: "I prefer autumn to summer.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l2-r9",
        options: [
          { text: "Our neighbours are from Mexico.", incorrect: false },
          { text: "My Aunt lives in a stone cottage near Bath.", incorrect: true, correction: "My aunt lives in a stone cottage near Bath.", explanation: "Keep family nouns like aunt lowercase when used with a possessive word like my." },
          { text: "The bridge crosses a wide river.", incorrect: false },
          { text: "We planted flowers in spring.", incorrect: false },
          { text: "He borrowed a camera from Ms Davis.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l2-r10",
        options: [
          { text: "They booked a hotel near Hyde Park.", incorrect: false },
          { text: "The children enjoyed the snow in Winter.", incorrect: true, correction: "The children enjoyed the snow in winter.", explanation: "Seasons such as winter are common nouns and should be lowercase." },
          { text: "My sister bought a wooden bookshelf.", incorrect: false },
          { text: "He speaks Arabic and French.", incorrect: false },
          { text: "The train from Prague arrived on time.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Distinguish named places, institutions, and titles from general nouns in fuller sentences.",
    items: [
      {
        id: "nouns-common-proper-nouns-l3-r1",
        options: [
          { text: "Dr Patel works at Green Street Clinic near the central square.", incorrect: false },
          { text: "My doctor works at a small clinic on the corner.", incorrect: false },
          { text: "We sailed across the Mediterranean Sea during our July holiday.", incorrect: false },
          { text: "The hikers photographed mount Fuji at sunrise.", incorrect: true, correction: "The hikers photographed Mount Fuji at sunrise.", explanation: "Capitalize all parts of a specific geographic name such as Mount Fuji." },
          { text: "Although the professor was busy, she answered every question.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l3-r2",
        options: [
          { text: "She graduated from Oxford University three years ago.", incorrect: false },
          { text: "The Mayor of the town spoke at the opening ceremony.", incorrect: true, correction: "The mayor of the town spoke at the opening ceremony.", explanation: "A general job title (the mayor) without a person's name is lowercase." },
          { text: "Many tourists visit Central Park in New York every autumn.", incorrect: false },
          { text: "Our family usually gathers for Thanksgiving in November.", incorrect: false },
          { text: "I prefer Italian food when we eat out on Saturdays.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l3-r3",
        options: [
          { text: "Captain Reed steered the ferry safely into the harbour.", incorrect: false },
          { text: "The captain of the ferry welcomed passengers at the gate.", incorrect: false },
          { text: "They spent two weeks camping beside lake Como.", incorrect: true, correction: "They spent two weeks camping beside Lake Como.", explanation: "Capitalize Lake as part of the proper name Lake Como." },
          { text: "When we visited Madrid, we toured the Prado Museum.", incorrect: false },
          { text: "A university in our city offers evening Spanish courses.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l3-r4",
        options: [
          { text: "Our local Doctor recommended getting more rest this week.", incorrect: true, correction: "Our local doctor recommended getting more rest this week.", explanation: "Doctor is a common noun when it is not used as a title before a name." },
          { text: "Professor Evans teaches European history on Tuesdays.", incorrect: false },
          { text: "The Danube flows through several countries before reaching the sea.", incorrect: false },
          { text: "We bought Japanese green tea at the market on King Street.", incorrect: false },
          { text: "He spent the whole summer working at a national park.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l3-r5",
        options: [
          { text: "The train crosses the Rhine just before entering Basel.", incorrect: false },
          { text: "She is reading a fascinating book about the Sahara Desert.", incorrect: false },
          { text: "Every spring, thousands of visitors walk through Kew Gardens.", incorrect: false },
          { text: "My cousin applied to a University in Edinburgh.", incorrect: true, correction: "My cousin applied to a university in Edinburgh.", explanation: "University is a common noun when used generally without a specific name." },
          { text: "Mr Clark has lived on Maple Avenue since 2018.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l3-r6",
        options: [
          { text: "The bridge over the river Thames was built more than a century ago.", incorrect: true, correction: "The bridge over the River Thames was built more than a century ago.", explanation: "Capitalize River when it forms part of the proper name River Thames." },
          { text: "A small river runs behind the historic abbey.", incorrect: false },
          { text: "They celebrated Independence Day with a picnic by the lake.", incorrect: false },
          { text: "Aunt Clara sent us postcards from Lisbon.", incorrect: false },
          { text: "The museum stays open late on Thursdays in summer.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l3-r7",
        options: [
          { text: "We booked a room at the Grand Hotel for Friday night.", incorrect: false },
          { text: "He met his Professor outside the library after lunch.", incorrect: true, correction: "He met his professor outside the library after lunch.", explanation: "Keep professor lowercase when it is not followed by a name." },
          { text: "The Atlantic Ocean separates Europe from North America.", incorrect: false },
          { text: "She speaks fluent Mandarin and writes it clearly.", incorrect: false },
          { text: "In winter, the mountain pass is often closed to traffic.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l3-r8",
        options: [
          { text: "The students visited London Zoo during their biology trip.", incorrect: false },
          { text: "Our train departed from Victoria Station right on time.", incorrect: false },
          { text: "They drove along the pacific coast for three days.", incorrect: true, correction: "They drove along the Pacific coast for three days.", explanation: "Capitalize Pacific because it is a proper name." },
          { text: "My uncle is a pilot who flies between Zurich and Milan.", incorrect: false },
          { text: "We always eat dinner together on New Year's Eve.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l3-r9",
        options: [
          { text: "She works for a charity based in Geneva.", incorrect: false },
          { text: "Mayor Brooks opened the new pedestrian bridge yesterday.", incorrect: false },
          { text: "We walked down Baker street looking for the old bookshop.", incorrect: true, correction: "We walked down Baker Street looking for the old bookshop.", explanation: "Capitalize Street when it is part of a specific street name like Baker Street." },
          { text: "The Swiss Alps attract hikers from all over the world.", incorrect: false },
          { text: "A local hotel offered discounts to festival guests.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l3-r10",
        options: [
          { text: "He bought a Swiss watch in Bern last October.", incorrect: false },
          { text: "The festival takes place in a large park near the port.", incorrect: false },
          { text: "She invited her Aunt to the graduation ceremony.", incorrect: true, correction: "She invited her aunt to the graduation ceremony.", explanation: "Family nouns like aunt stay lowercase after a possessive like her." },
          { text: "We visited Edinburgh Castle before taking the evening train.", incorrect: false },
          { text: "The Nile is one of the longest rivers in Africa.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle capitalization errors with academic subjects, compass directions, and institutional names.",
    items: [
      {
        id: "nouns-common-proper-nouns-l4-r1",
        options: [
          { text: "She is studying biology and English literature at university this year.", incorrect: false },
          { text: "After leaving the port, the ferry sailed north toward the outer islands.", incorrect: false },
          { text: "He plans to study Economics and French at the University of Edinburgh.", incorrect: true, correction: "He plans to study economics and French at the University of Edinburgh.", explanation: "General academic subjects like economics are common nouns and stay lowercase, unlike languages." },
          { text: "They spent three months travelling across Southeast Asia.", incorrect: false },
          { text: "I asked Dad whether he still had the spare key to the studio.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l4-r2",
        options: [
          { text: "The birds migrate south every autumn before the first frost.", incorrect: false },
          { text: "We drove through the South of France on our way to Barcelona.", incorrect: true, correction: "We drove through the south of France on our way to Barcelona.", explanation: "Compass words used for a general geographic area of a country (the south of France) are usually lowercase." },
          { text: "She has a degree in chemistry from Manchester University.", incorrect: false },
          { text: "The Middle East has a rich history of trade and architecture.", incorrect: false },
          { text: "Although Mom prefers tea, she keeps fresh coffee for guests.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l4-r3",
        options: [
          { text: "He works in the History department at a college in Bristol.", incorrect: true, correction: "He works in the history department at a college in Bristol.", explanation: "Keep general subject names like history lowercase unless using the official capitalized title (Department of History)." },
          { text: "South Korea is known for its fast rail network and mountain trails.", incorrect: false },
          { text: "The wind blew steadily from the west throughout the afternoon.", incorrect: false },
          { text: "Her sister is reading modern history and German.", incorrect: false },
          { text: "The committee met at the Royal Society on Tuesday morning.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l4-r4",
        options: [
          { text: "Our professor of physics previously taught in Zurich.", incorrect: false },
          { text: "The coastal highway heads west along the cliffs for twenty miles.", incorrect: false },
          { text: "They opened a new branch in North America last spring.", incorrect: false },
          { text: "She passed mathematics, physics, and spanish with top marks.", incorrect: true, correction: "She passed mathematics, physics, and Spanish with top marks.", explanation: "Capitalize languages such as Spanish, even when listed beside lowercase subjects." },
          { text: "We told Uncle Peter that the train had been delayed.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l4-r5",
        options: [
          { text: "The northernmost town in Norway experiences weeks of midnight sun.", incorrect: false },
          { text: "I spoke to the University Librarian about borrowing the rare atlas.", incorrect: true, correction: "I spoke to the university librarian about borrowing the rare atlas.", explanation: "Common job titles and generic nouns like university librarian stay lowercase." },
          { text: "He prefers studying European history rather than pure mathematics.", incorrect: false },
          { text: "The train turned east after crossing the stone viaduct.", incorrect: false },
          { text: "We visited the National Gallery before catching our flight.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l4-r6",
        options: [
          { text: "She has always been interested in astronomy and Japanese.", incorrect: false },
          { text: "The storm moved North across the channel during the night.", incorrect: true, correction: "The storm moved north across the channel during the night.", explanation: "Compass directions (north, south, east, west) are lowercase when showing direction." },
          { text: "Dr Sato chairs the Department of Marine Biology.", incorrect: false },
          { text: "My uncle taught geography for thirty years.", incorrect: false },
          { text: "They stayed in Northern Ireland for a week in July.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l4-r7",
        options: [
          { text: "The principal of the college welcomed the new students at noon.", incorrect: false },
          { text: "Her essay compares French and Italian cinema from the 1960s.", incorrect: false },
          { text: "He enrolled in a Philosophy course at the evening college.", incorrect: true, correction: "He enrolled in a philosophy course at the evening college.", explanation: "General academic subjects like philosophy are lowercase." },
          { text: "The mountain range lies to the east of the capital.", incorrect: false },
          { text: "Wait until Grandma sees the photographs from our trip.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l4-r8",
        options: [
          { text: "She works as a senior architect in central London.", incorrect: false },
          { text: "They flew from West Africa to Lisbon early on Monday.", incorrect: false },
          { text: "My dad asked if I still needed a ride to the airport.", incorrect: false },
          { text: "Our high school offers courses in French, Latin, and Biology.", incorrect: true, correction: "Our high school offers courses in French, Latin, and biology.", explanation: "Biology is a general science subject and should be lowercase, unlike languages." },
          { text: "The ferry crosses the English Channel in ninety minutes.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l4-r9",
        options: [
          { text: "He spent two semesters studying architecture in Milan.", incorrect: false },
          { text: "The Museum of Modern Art is closed on Wednesdays.", incorrect: false },
          { text: "We walked South along the coastal path until we reached the cove.", incorrect: true, correction: "We walked south along the coastal path until we reached the cove.", explanation: "Keep compass directions lowercase when they describe movement or direction." },
          { text: "Both my brother and my sister speak fluent Swedish.", incorrect: false },
          { text: "The treaty was signed in Geneva in October 1995.", incorrect: false },
        ],
      },
      {
        id: "nouns-common-proper-nouns-l4-r10",
        options: [
          { text: "The professor explained the difference between Roman law and modern law.", incorrect: false },
          { text: "We visited the Lake District during a rainy week in April.", incorrect: false },
          { text: "She hopes to study Psychology at a university in Dublin.", incorrect: true, correction: "She hopes to study psychology at a university in Dublin.", explanation: "Academic subjects such as psychology are common nouns and stay lowercase." },
          { text: "The coastal breeze usually blows from the southwest in summer.", incorrect: false },
          { text: "I reminded Aunt Mary that the concert begins at seven.", incorrect: false },
        ],
      },
    ],
  },
];
