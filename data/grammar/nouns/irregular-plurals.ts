import type { MistakeLevel } from "@/data/grammar/types";

export const irregularPluralsLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use common irregular plural nouns such as men, women, children, people, teeth, feet, mice, and geese.",
    items: [
      {
        id: "nouns-irregular-plurals-l1-r1",
        options: [
          { text: "The men are waiting near the front gate.", incorrect: false },
          { text: "Those women work at the city library.", incorrect: false },
          { text: "Many people use this bus every morning.", incorrect: false },
          { text: "There are three childs playing in the garden.", incorrect: true, correction: "There are three children playing in the garden.", explanation: "Child has an irregular plural form: children." },
          { text: "Brush your teeth before going to bed.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l1-r2",
        options: [
          { text: "My foots are cold after walking in the snow.", incorrect: true, correction: "My feet are cold after walking in the snow.", explanation: "The plural of foot is feet, not foots." },
          { text: "We saw two grey mice in the old barn.", incorrect: false },
          { text: "The white geese are swimming on the lake.", incorrect: false },
          { text: "The children are reading quietly upstairs.", incorrect: false },
          { text: "Five people came to our Saturday workshop.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l1-r3",
        options: [
          { text: "She has two young children at primary school.", incorrect: false },
          { text: "Several men helped push the car out of the mud.", incorrect: false },
          { text: "The dentist checked all of my tooths today.", incorrect: true, correction: "The dentist checked all of my teeth today.", explanation: "The plural of tooth is teeth, not tooths." },
          { text: "Those women are engineers at the power station.", incorrect: false },
          { text: "We heard wild geese flying south at dawn.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l1-r4",
        options: [
          { text: "Two mans were painting the wooden fence.", incorrect: true, correction: "Two men were painting the wooden fence.", explanation: "The plural of man is men, not mans." },
          { text: "The mice hid behind the sacks of grain.", incorrect: false },
          { text: "My feet hurt after hiking for five hours.", incorrect: false },
          { text: "Most people enjoy a warm meal in winter.", incorrect: false },
          { text: "The children drew pictures of farm animals.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l1-r5",
        options: [
          { text: "Our cat chased two tiny mice across the yard.", incorrect: false },
          { text: "Three women sat together on the park bench.", incorrect: false },
          { text: "His teeth are very white and healthy.", incorrect: false },
          { text: "There were twenty peoples waiting at the ticket desk.", incorrect: true, correction: "There were twenty people waiting at the ticket desk.", explanation: "Use people (without -s) for more than one person." },
          { text: "The children put on their warm coats.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l1-r6",
        options: [
          { text: "We saw six gooses walking along the riverbank.", incorrect: true, correction: "We saw six geese walking along the riverbank.", explanation: "The plural of goose is geese, not gooses." },
          { text: "The men carried the heavy boxes downstairs.", incorrect: false },
          { text: "How many people live in your village?", incorrect: false },
          { text: "Put warm socks on your feet tonight.", incorrect: false },
          { text: "Both women speak fluent Spanish.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l1-r7",
        options: [
          { text: "Four womans joined our evening book club.", incorrect: true, correction: "Four women joined our evening book club.", explanation: "The plural of woman is women, not womans." },
          { text: "The children are learning a new song.", incorrect: false },
          { text: "Shark teeth are sharp and triangular.", incorrect: false },
          { text: "Two men were repairing the stone wall.", incorrect: false },
          { text: "A few people stayed after the concert.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l1-r8",
        options: [
          { text: "The farmer fed the geese before breakfast.", incorrect: false },
          { text: "There are two mouses living under the wooden shed.", incorrect: true, correction: "There are two mice living under the wooden shed.", explanation: "For the animal, the plural of mouse is mice." },
          { text: "Wash your feet before stepping onto the rug.", incorrect: false },
          { text: "Many people travel by train in summer.", incorrect: false },
          { text: "The men wore thick gloves in the cold wind.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l1-r9",
        options: [
          { text: "These women run a small bakery on Oak Street.", incorrect: false },
          { text: "The children laughed at the funny puppet.", incorrect: false },
          { text: "He brushed his teeth and washed his face.", incorrect: false },
          { text: "Two oxen pulled the heavy wooden cart.", incorrect: false },
          { text: "Three person are waiting outside the office.", incorrect: true, correction: "Three people are waiting outside the office.", explanation: "The usual plural of person is people." },
        ],
      },
      {
        id: "nouns-irregular-plurals-l1-r10",
        options: [
          { text: "Some people prefer tea to coffee in the morning.", incorrect: false },
          { text: "The geese made a lot of noise near the pond.", incorrect: false },
          { text: "All the child are sitting at their desks.", incorrect: true, correction: "All the children are sitting at their desks.", explanation: "Use the irregular plural children with all the and are." },
          { text: "His feet were muddy after the forest walk.", incorrect: false },
          { text: "Those men work on the fishing boat.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use nouns with the same singular and plural form, and check verb agreement with irregular plurals.",
    items: [
      {
        id: "nouns-irregular-plurals-l2-r1",
        options: [
          { text: "One white sheep is standing beside the wooden fence.", incorrect: false },
          { text: "Five sheep are grazing in the green field.", incorrect: false },
          { text: "We caught two fresh fish in the mountain river.", incorrect: false },
          { text: "There were ten deers near the edge of the forest.", incorrect: true, correction: "There were ten deer near the edge of the forest.", explanation: "Deer has the same form in both singular and plural (no -s)." },
          { text: "These children are ready for the swimming lesson.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l2-r2",
        options: [
          { text: "The men who repaired the roof finished before noon.", incorrect: false },
          { text: "Many people uses this path to walk to the station.", incorrect: true, correction: "Many people use this path to walk to the station.", explanation: "People is plural, so use the plural verb use." },
          { text: "Three modern aircraft landed at the airport this morning.", incorrect: false },
          { text: "My feet feel much warmer in these woollen socks.", incorrect: false },
          { text: "We saw several wild salmon jumping upstream.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l2-r3",
        options: [
          { text: "The farmer counted forty sheep in the upper meadow.", incorrect: false },
          { text: "Those women work in the hospital laboratory.", incorrect: false },
          { text: "The sheeps in the valley were sheared in late spring.", incorrect: true, correction: "The sheep in the valley were sheared in late spring.", explanation: "Sheep never takes -s in the plural." },
          { text: "A deer crossed the quiet country road at dusk.", incorrect: false },
          { text: "Two bus drivers helped the lost tourist find his hotel.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l2-r4",
        options: [
          { text: "The children in class four is painting a large mural.", incorrect: true, correction: "The children in class four are painting a large mural.", explanation: "Children is plural and takes the plural verb are." },
          { text: "We saw three trout swimming under the stone bridge.", incorrect: false },
          { text: "Both men were wearing bright yellow safety vests.", incorrect: false },
          { text: "Several deer were resting under the tall pine trees.", incorrect: false },
          { text: "Do these shoes hurt your feet?", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l2-r5",
        options: [
          { text: "A small aircraft flew over the harbour at noon.", incorrect: false },
          { text: "Our cat caught two mice near the garden wall.", incorrect: false },
          { text: "The pond has dozens of colourful fish.", incorrect: false },
          { text: "Five aircrafts were parked outside the main hangar.", incorrect: true, correction: "Five aircraft were parked outside the main hangar.", explanation: "Aircraft has the same form in singular and plural; do not add -s." },
          { text: "All the women in the choir wore dark blue scarves.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l2-r6",
        options: [
          { text: "Two men were carrying a long wooden ladder.", incorrect: false },
          { text: "My teeth is sensitive to very cold water.", incorrect: true, correction: "My teeth are sensitive to very cold water.", explanation: "Teeth is plural and requires the plural verb are." },
          { text: "We spotted a herd of deer on the misty hillside.", incorrect: false },
          { text: "How many sheep does your uncle keep on his farm?", incorrect: false },
          { text: "The geese chased the dog out of the farmyard.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l2-r7",
        options: [
          { text: "Those mice has eaten a hole in the flour bag.", incorrect: true, correction: "Those mice have eaten a hole in the flour bag.", explanation: "Mice is plural and takes the plural auxiliary have." },
          { text: "Three fishermen returned with baskets of silver fish.", incorrect: false },
          { text: "The children stayed indoors during the thunderstorm.", incorrect: false },
          { text: "One deer stood motionless beside the lake.", incorrect: false },
          { text: "Many people enjoy cycling along the canal.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l2-r8",
        options: [
          { text: "The sheep are gathered near the stone barn.", incorrect: false },
          { text: "Several women from our street started a garden club.", incorrect: false },
          { text: "We caught three salmons during our weekend by the river.", incorrect: true, correction: "We caught three salmon during our weekend by the river.", explanation: "Salmon normally has the same form in singular and plural." },
          { text: "These men have worked at the port for twenty years.", incorrect: false },
          { text: "His feet were sore after standing all day.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l2-r9",
        options: [
          { text: "A flock of geese was flying above the fields.", incorrect: false },
          { text: "The women at the reception desk was very helpful.", incorrect: true, correction: "The women at the reception desk were very helpful.", explanation: "Women is plural, so use the plural verb were." },
          { text: "How many fish did you see in the clear pool?", incorrect: false },
          { text: "Two deer ran swiftly across the meadow.", incorrect: false },
          { text: "People in this town are very welcoming.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l2-r10",
        options: [
          { text: "Five sheep were blocking the narrow mountain lane.", incorrect: false },
          { text: "The children's boots are drying beside the radiator.", incorrect: false },
          { text: "Two men works in the bakery before sunrise.", incorrect: true, correction: "Two men work in the bakery before sunrise.", explanation: "Men is plural, so use the base verb work without -s." },
          { text: "We saw three trout in the shallow stream.", incorrect: false },
          { text: "Those aircraft carry supplies to the northern islands.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use irregular plurals in compound nouns and common academic nouns (analyses, criteria, phenomena, crises).",
    items: [
      {
        id: "nouns-irregular-plurals-l3-r1",
        options: [
          { text: "The scientists compared two water analyses from the coastal river.", incorrect: false },
          { text: "Applicants must meet all four criteria listed on the form.", incorrect: false },
          { text: "Both of her mother-in-laws live in the same coastal town.", incorrect: true, correction: "Both of her mothers-in-law live in the same coastal town.", explanation: "In compound nouns like mother-in-law, pluralize the main noun (mothers-in-law)." },
          { text: "Northern lights are one of nature's most impressive phenomena.", incorrect: false },
          { text: "The island survived two economic crises during that decade.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l3-r2",
        options: [
          { text: "Several rare species of orchids grow in this valley.", incorrect: false },
          { text: "The researchers tested three competing hypotheses in the lab.", incorrect: false },
          { text: "The judges used three strict criterias to score each essay.", incorrect: true, correction: "The judges used three strict criteria to score each essay.", explanation: "Criteria is already the plural of criterion; never add -s." },
          { text: "Her brothers-in-law helped build the wooden terrace.", incorrect: false },
          { text: "Two small oases appeared on the edge of the desert.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l3-r3",
        options: [
          { text: "Astronomers have recorded many unusual phenomenons this year.", incorrect: true, correction: "Astronomers have recorded many unusual phenomena this year.", explanation: "The plural of phenomenon is phenomena, not phenomenons." },
          { text: "Both theses were reviewed by an external committee.", incorrect: false },
          { text: "We saw two bus drivers chatting outside the terminal.", incorrect: false },
          { text: "The lab published three detailed analyses of the soil samples.", incorrect: false },
          { text: "Hundreds of deer live in the protected national park.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l3-r4",
        options: [
          { text: "Add two spoonfuls of honey to the warm lemon drink.", incorrect: false },
          { text: "His two sister-in-laws are travelling from Dublin tomorrow.", incorrect: true, correction: "His two sisters-in-law are travelling from Dublin tomorrow.", explanation: "Pluralize the main noun sister: sisters-in-law." },
          { text: "The doctors compared two independent diagnoses before deciding.", incorrect: false },
          { text: "Several species of whales migrate past this cape in autumn.", incorrect: false },
          { text: "All the criteria for the scholarship are explained online.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l3-r5",
        options: [
          { text: "The report includes two separate analysises of traffic flow.", incorrect: true, correction: "The report includes two separate analyses of traffic flow.", explanation: "Nouns ending in -is (analysis) change to -es in the plural (analyses)." },
          { text: "The hikers spotted three wild goats on the rocky cliff.", incorrect: false },
          { text: "Both of my fathers-in-law enjoy restoring vintage clocks.", incorrect: false },
          { text: "Those natural phenomena still puzzle local meteorologists.", incorrect: false },
          { text: "The emergency crew handled two major crises last winter.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l3-r6",
        options: [
          { text: "The museum acquired two rare cacti from a botanical collection.", incorrect: false },
          { text: "During the storm, two crisises delayed ferry departures for hours.", incorrect: true, correction: "During the storm, two crises delayed ferry departures for hours.", explanation: "Crisis changes -is to -es in the plural (crises)." },
          { text: "Three passers-by pointed us toward the hidden courtyard.", incorrect: false },
          { text: "The two curricula share the same core mathematics modules.", incorrect: false },
          { text: "Many people still prefer printed maps when hiking.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l3-r7",
        options: [
          { text: "The graduate students defended their thesises in June.", incorrect: true, correction: "The graduate students defended their theses in June.", explanation: "Thesis changes -is to -es in the plural (theses)." },
          { text: "These criteria help editors choose the clearest photographs.", incorrect: false },
          { text: "Our neighbours' sons-in-law painted the garden gate.", incorrect: false },
          { text: "Five species of butterflies were counted in the meadow.", incorrect: false },
          { text: "The children collected colourful leaves along the path.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l3-r8",
        options: [
          { text: "The study examined how different stimuli affect sleep quality.", incorrect: false },
          { text: "Two cupfuls of flour are enough for this pastry recipe.", incorrect: false },
          { text: "The biologist identified three new specieses of freshwater fish.", incorrect: true, correction: "The biologist identified three new species of freshwater fish.", explanation: "Species has the same form in singular and plural; never add -es." },
          { text: "All four runners-up received certificates at the ceremony.", incorrect: false },
          { text: "Those phenomena are rarely observed so far south.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l3-r9",
        options: [
          { text: "The team tested two alternative hypotheses during the trial.", incorrect: false },
          { text: "My daughters-in-law organised a surprise dinner for my birthday.", incorrect: false },
          { text: "Three small oasises provided shade for the desert travellers.", incorrect: true, correction: "Three small oases provided shade for the desert travellers.", explanation: "Oasis changes -is to -es in the plural (oases)." },
          { text: "Both criteria must be met before the grant is approved.", incorrect: false },
          { text: "Several aircraft waited on the runway for de-icing.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l3-r10",
        options: [
          { text: "The clinic issued two different diagnosises for the same symptoms.", incorrect: true, correction: "The clinic issued two different diagnoses for the same symptoms.", explanation: "Diagnosis changes -is to -es in the plural (diagnoses)." },
          { text: "His brothers-in-law run a small boatyard near the harbour.", incorrect: false },
          { text: "The researchers published three chemical analyses in the journal.", incorrect: false },
          { text: "Two television series were filmed in our coastal town.", incorrect: false },
          { text: "We saw dozens of wild geese resting beside the marsh.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle singular-versus-plural errors with classical plurals and zero-plural nouns in complex clauses.",
    items: [
      {
        id: "nouns-irregular-plurals-l4-r1",
        options: [
          { text: "That single criterion alone determines whether a project qualifies for funding.", incorrect: false },
          { text: "The newly discovered bacteria were resistant to standard antibiotics.", incorrect: false },
          { text: "A strange phenomenon appeared above the northern horizon before midnight.", incorrect: false },
          { text: "Price is not the only criteria we consider when choosing a supplier.", incorrect: true, correction: "Price is not the only criterion we consider when choosing a supplier.", explanation: "Criterion is singular; criteria is plural and cannot be used for one item." },
          { text: "Several appendices at the back of the report contain raw survey tables.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l4-r2",
        options: [
          { text: "Each hypothesis was tested independently before any conclusions were drawn.", incorrect: false },
          { text: "This rare phenomena occurs only when warm air meets a cold sea current.", incorrect: true, correction: "This rare phenomenon occurs only when warm air meets a cold sea current.", explanation: "Use the singular form phenomenon after This and with the singular verb occurs." },
          { text: "The visual stimuli used in the memory experiment were carefully timed.", incorrect: false },
          { text: "Every endangered species in the reserve is monitored by rangers.", incorrect: false },
          { text: "Those curricula were revised to include more practical lab hours.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l4-r3",
        options: [
          { text: "A single bacterium can multiply rapidly under warm, moist conditions.", incorrect: false },
          { text: "The two editors-in-chief disagreed on how to footnote the archival letters.", incorrect: false },
          { text: "Several competing hypothesis were discussed during the afternoon colloquium.", incorrect: true, correction: "Several competing hypotheses were discussed during the afternoon colloquium.", explanation: "Use the plural form hypotheses after several and with were." },
          { text: "One television series from that studio won three international awards.", incorrect: false },
          { text: "The indices at the end of both volumes make cross-referencing effortless.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l4-r4",
        options: [
          { text: "The alumni of the conservatory organised a benefit recital in May.", incorrect: false },
          { text: "That particular bacteria thrives in cold mountain springs.", incorrect: true, correction: "That particular bacterium thrives in cold mountain springs.", explanation: "Bacteria is plural; use the singular bacterium after That and with thrives." },
          { text: "Two separate crises forced the ferry operator to revise its timetable.", incorrect: false },
          { text: "Every series of workshops begins with a practical safety briefing.", incorrect: false },
          { text: "The fungi growing on the fallen oak were photographed by a botanist.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l4-r5",
        options: [
          { text: "The stimuli presented during the second trial was recorded on video.", incorrect: true, correction: "The stimuli presented during the second trial were recorded on video.", explanation: "Stimuli is the plural of stimulus, so use the plural verb were." },
          { text: "A thorough analysis of the medieval ledger took nearly six weeks.", incorrect: false },
          { text: "Both criteria listed in section four apply to part-time applicants.", incorrect: false },
          { text: "The vertebrae in the fossil skeleton were remarkably well preserved.", incorrect: false },
          { text: "Every aircraft in the fleet undergoes an inspection every thirty days.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l4-r6",
        options: [
          { text: "These three phenomena are closely linked to seasonal wind patterns.", incorrect: false },
          { text: "A new series of lectures on urban ecology starts next Monday.", incorrect: false },
          { text: "Several early diagnosis proved inaccurate once the lab results arrived.", incorrect: true, correction: "Several early diagnoses proved inaccurate once the lab results arrived.", explanation: "Use the plural form diagnoses after several." },
          { text: "The court-martialed officer's memoirs were published posthumously.", incorrect: false },
          { text: "Each alumnus receives a quarterly newsletter from the department.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l4-r7",
        options: [
          { text: "One species of arctic tern migrates thousands of miles each year.", incorrect: false },
          { text: "The criteria for selecting archival exhibits has changed since 2020.", incorrect: true, correction: "The criteria for selecting archival exhibits have changed since 2020.", explanation: "Criteria is plural, so use the plural auxiliary have." },
          { text: "Two independent analyses confirmed the presence of trace minerals.", incorrect: false },
          { text: "That oasis was once an essential stop for caravan traders.", incorrect: false },
          { text: "All four brothers-in-law attended the family reunion in Cork.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l4-r8",
        options: [
          { text: "The larvae of this coastal beetle feed on decaying driftwood.", incorrect: false },
          { text: "Every phenomenon described in the handbook can be observed without a telescope.", incorrect: false },
          { text: "A new curriculum was introduced across all regional technical schools.", incorrect: false },
          { text: "Two small oasis was visible from the ridge at midday.", incorrect: true, correction: "Two small oases were visible from the ridge at midday.", explanation: "Use the plural oases and the plural verb were after Two." },
          { text: "The mice used in the behavioural study were housed in quiet rooms.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l4-r9",
        options: [
          { text: "The memoranda circulated by the legal office clarified the new policy.", incorrect: false },
          { text: "Every species in the lagoon depend on clean tidal water.", incorrect: true, correction: "Every species in the lagoon depends on clean tidal water.", explanation: "Every species is singular in grammar, so use the singular verb depends." },
          { text: "Those diagnoses were confirmed by two senior specialists.", incorrect: false },
          { text: "Several passers-by offered to help carry the dropped crates.", incorrect: false },
          { text: "The phenomena observed at high altitude were documented carefully.", incorrect: false },
        ],
      },
      {
        id: "nouns-irregular-plurals-l4-r10",
        options: [
          { text: "A single stimulus can trigger a rapid response in the nervous system.", incorrect: false },
          { text: "Both theses offer compelling evidence for early maritime trade.", incorrect: false },
          { text: "The alumni association hosts an annual dinner in Edinburgh.", incorrect: false },
          { text: "The new bacteria strain has been studied in three laboratories.", incorrect: false },
          { text: "Neither of those two criterion explains why the bridge swayed in light wind.", incorrect: true, correction: "Neither of those two criteria explains why the bridge swayed in light wind.", explanation: "After those two, use the plural form criteria." },
        ],
      },
    ],
  },
];
