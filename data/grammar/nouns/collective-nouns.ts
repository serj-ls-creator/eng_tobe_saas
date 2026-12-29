import type { MistakeLevel } from "@/data/grammar/types";

export const collectiveNounsMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use common collective nouns with of + plural noun and singular verbs for one unit.",
    items: [
      {
        id: "nouns-collective-nouns-l1-r1",
        options: [
          { text: "The band is playing at the town hall tonight.", incorrect: false },
          { text: "My family lives near the river.", incorrect: false },
          { text: "The audience was quiet during the solo.", incorrect: false },
          { text: "A herd of cattles gathered near the stream.", incorrect: true, correction: "A herd of cattle gathered near the stream.", explanation: "Cattle is already plural and never takes an -s ending." },
          { text: "Our school choir practises every Tuesday.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l1-r2",
        options: [
          { text: "A bouquet flowers was placed beside the guest book.", incorrect: true, correction: "A bouquet of flowers was placed beside the guest book.", explanation: "Use of between a collective noun (bouquet) and the plural noun (flowers)." },
          { text: "The class starts at nine o'clock sharp.", incorrect: false },
          { text: "Our team has a new coach this season.", incorrect: false },
          { text: "A flock of birds flew over the harbour.", incorrect: false },
          { text: "The orchestra is tuning on the stage.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l1-r3",
        options: [
          { text: "The crew cleaned the ferry deck before boarding.", incorrect: false },
          { text: "She bought a bunch of fresh grapes at the market.", incorrect: false },
          { text: "A pride of lion rested in the shade of the tree.", incorrect: true, correction: "A pride of lions rested in the shade of the tree.", explanation: "Use the plural noun lions after a pride of." },
          { text: "The family is having dinner together tonight.", incorrect: false },
          { text: "A small crowd waited outside the bookshop.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l1-r4",
        options: [
          { text: "A pack of wolf crossed the snowy valley.", incorrect: true, correction: "A pack of wolves crossed the snowy valley.", explanation: "Use the plural noun wolves after a pack of." },
          { text: "The staff at this hotel is very helpful.", incorrect: false },
          { text: "He found a bunch of keys on the bench.", incorrect: false },
          { text: "The committee meets on the first Monday of each month.", incorrect: false },
          { text: "A team of volunteers painted the library walls.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l1-r5",
        options: [
          { text: "The choir sang three traditional songs.", incorrect: false },
          { text: "She brought a pack of playing cards for the train.", incorrect: false },
          { text: "The jury listened carefully to every witness.", incorrect: false },
          { text: "A flock of sheep was grazing on the hillside.", incorrect: false },
          { text: "Two teams from our town was in the regional final.", incorrect: true, correction: "Two teams from our town were in the regional final.", explanation: "Two teams is plural, so use the plural verb were." },
        ],
      },
      {
        id: "nouns-collective-nouns-l1-r6",
        options: [
          { text: "The club is organising a weekend hike.", incorrect: false },
          { text: "A swarm bees flew around the apple tree.", incorrect: true, correction: "A swarm of bees flew around the apple tree.", explanation: "Put of between a swarm and bees." },
          { text: "My class is visiting the science museum tomorrow.", incorrect: false },
          { text: "A pair of swans glided across the lake.", incorrect: false },
          { text: "The company is opening a new office in Leeds.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l1-r7",
        options: [
          { text: "The audiences clapped loudly after the final song.", incorrect: true, correction: "The audience clapped loudly after the final song.", explanation: "Use singular audience for the group of listeners at one event." },
          { text: "A herd of deer appeared at the edge of the woods.", incorrect: false },
          { text: "The band recorded two new tracks in the studio.", incorrect: false },
          { text: "He carried a stack of books into the classroom.", incorrect: false },
          { text: "The council approved the plan for a new park.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l1-r8",
        options: [
          { text: "A group of tourists stopped to take photos.", incorrect: false },
          { text: "The family is planning a summer trip to Wales.", incorrect: false },
          { text: "She placed a bunch of tulip in the glass vase.", incorrect: true, correction: "She placed a bunch of tulips in the glass vase.", explanation: "Use the plural noun tulips after a bunch of." },
          { text: "The crew welcomed passengers at the gate.", incorrect: false },
          { text: "Our school team won the Saturday match.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l1-r9",
        options: [
          { text: "The government is funding a new railway line.", incorrect: false },
          { text: "Three families lives in the stone cottages by the bay.", incorrect: true, correction: "Three families live in the stone cottages by the bay.", explanation: "Three families is plural, so use the plural verb live." },
          { text: "A flock of geese landed on the quiet pond.", incorrect: false },
          { text: "The cast rehearsed all afternoon for Friday's show.", incorrect: false },
          { text: "He gave her a bouquet of yellow roses.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l1-r10",
        options: [
          { text: "The public is invited to the autumn exhibition.", incorrect: false },
          { text: "A herd of cows walked slowly down the lane.", incorrect: false },
          { text: "The choir is performing at the cathedral on Sunday.", incorrect: false },
          { text: "A crowd of person gathered near the clock tower.", incorrect: true, correction: "A crowd of people gathered near the clock tower.", explanation: "Use the plural noun people after a crowd of." },
          { text: "Our department has twelve full-time engineers.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use singular verbs with a group of + plural noun and keep pronouns and verbs consistent.",
    items: [
      {
        id: "nouns-collective-nouns-l2-r1",
        options: [
          { text: "A group of students is waiting outside the studio.", incorrect: false },
          { text: "A flock of geese was crossing the country road.", incorrect: false },
          { text: "The family is at home, and they are watching a film.", incorrect: false },
          { text: "A group of people are standing beside the ticket desk.", incorrect: true, correction: "A group of people is standing beside the ticket desk.", explanation: "The head noun is singular (A group), so use the singular verb is." },
          { text: "Our team is wearing its new blue uniform today.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l2-r2",
        options: [
          { text: "The band is popular, and it plays every Friday night.", incorrect: false },
          { text: "The family is at home. They is cooking dinner together.", incorrect: true, correction: "The family is at home. They are cooking dinner together.", explanation: "Match the plural pronoun They with the plural verb are." },
          { text: "A stack of old magazines was sitting on the shelf.", incorrect: false },
          { text: "The class is preparing its presentation for tomorrow.", incorrect: false },
          { text: "A herd of wild horses was spotted in the valley.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l2-r3",
        options: [
          { text: "A bunch of silver keys was lying near the front door.", incorrect: false },
          { text: "The jury has reached its decision after three hours.", incorrect: false },
          { text: "A flock of seabirds were circling above the fishing boat.", incorrect: true, correction: "A flock of seabirds was circling above the fishing boat.", explanation: "The head noun is singular (A flock), so use the singular verb was." },
          { text: "Our club meets every Wednesday in the community hall.", incorrect: false },
          { text: "The choir is proud of its performance at the festival.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l2-r4",
        options: [
          { text: "A pack of wolves were heard howling near the ridge.", incorrect: true, correction: "A pack of wolves was heard howling near the ridge.", explanation: "A pack is singular, so use was instead of were." },
          { text: "The orchestra is tuning its instruments before the curtain rises.", incorrect: false },
          { text: "My family always celebrates New Year's Eve at my aunt's house.", incorrect: false },
          { text: "A crowd of commuters was waiting for the delayed express.", incorrect: false },
          { text: "The committee is reviewing all twenty applications today.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l2-r5",
        options: [
          { text: "A pile of clean towels was placed in the guest room.", incorrect: false },
          { text: "The staff is having a short meeting before the shop opens.", incorrect: false },
          { text: "A herd of goats was climbing the rocky path.", incorrect: false },
          { text: "The audience is clapping loudly, and it love the encore.", incorrect: true, correction: "The audience is clapping loudly, and it loves the encore.", explanation: "Match the singular pronoun it with the singular verb loves." },
          { text: "A pair of binoculars is kept on the windowsill.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l2-r6",
        options: [
          { text: "A collection of rare maps is displayed in the east wing.", incorrect: false },
          { text: "A row of tall oak trees were planted along the lane.", incorrect: true, correction: "A row of tall oak trees was planted along the lane.", explanation: "The head noun is singular (A row), so use the singular verb was." },
          { text: "The team has been training hard for the autumn tournament.", incorrect: false },
          { text: "A bouquet of wildflowers smells lovely on the kitchen table.", incorrect: false },
          { text: "The cast is ready for tonight's opening performance.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l2-r7",
        options: [
          { text: "A bundle of handwritten letters were found in the attic.", incorrect: true, correction: "A bundle of handwritten letters was found in the attic.", explanation: "A bundle is singular, so use the singular verb was." },
          { text: "The company has announced its plan to open a new branch.", incorrect: false },
          { text: "A team of archaeologists is excavating the Roman bathhouse.", incorrect: false },
          { text: "The class enjoys reading short plays aloud.", incorrect: false },
          { text: "A fleet of electric buses serves the city centre.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l2-r8",
        options: [
          { text: "A pair of leather gloves was left on the train seat.", incorrect: false },
          { text: "The band has released its third album this spring.", incorrect: false },
          { text: "A swarm of bees were buzzing near the garden gate.", incorrect: true, correction: "A swarm of bees was buzzing near the garden gate.", explanation: "The head noun is singular (A swarm), so use was." },
          { text: "Our school orchestra plays at the town festival every June.", incorrect: false },
          { text: "A basket of fresh apples sits on the counter.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l2-r9",
        options: [
          { text: "The council is voting on the new cycle lane tonight.", incorrect: false },
          { text: "A set of wooden chairs were delivered to the café.", incorrect: true, correction: "A set of wooden chairs was delivered to the café.", explanation: "A set is singular and takes the singular verb was." },
          { text: "The crew is checking the lifeboats before departure.", incorrect: false },
          { text: "A group of hikers was resting beside the waterfall.", incorrect: false },
          { text: "The audience stayed seated until the credits finished.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l2-r10",
        options: [
          { text: "A series of evening lectures begins next Thursday.", incorrect: false },
          { text: "The family has lived in this stone house since 1998.", incorrect: false },
          { text: "A box of antique coins were donated to the museum.", incorrect: true, correction: "A box of antique coins was donated to the museum.", explanation: "The head noun is singular (A box), so use was." },
          { text: "The choir is rehearsing in the chapel this afternoon.", incorrect: false },
          { text: "A herd of elephants was drinking at the river.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Choose accurate collective nouns for people, animals, and objects, and check agreement in longer sentences.",
    items: [
      {
        id: "nouns-collective-nouns-l3-r1",
        options: [
          { text: "A school of silver fish swam beneath the wooden pier.", incorrect: false },
          { text: "The ship's crew worked calmly during the sudden squall.", incorrect: false },
          { text: "A panel of judges will announce the essay winner at noon.", incorrect: false },
          { text: "We saw a herd of bees hovering around the lavender bushes.", incorrect: true, correction: "We saw a swarm of bees hovering around the lavender bushes.", explanation: "Use a swarm (not a herd) for bees and other flying insects." },
          { text: "A stack of freshly printed leaflets was waiting by the door.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l3-r2",
        options: [
          { text: "A fleet of fishing boats returned to the harbour before dusk.", incorrect: false },
          { text: "The diving team spotted a flock of colourful fish near the reef.", incorrect: true, correction: "The diving team spotted a school of colourful fish near the reef.", explanation: "Use a school (or shoal) for a group of fish, not a flock." },
          { text: "Although the committee was divided at first, it reached a compromise.", incorrect: false },
          { text: "A choir of thirty voices filled the stone hall with music.", incorrect: false },
          { text: "She bought a set of stainless-steel measuring spoons.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l3-r3",
        options: [
          { text: "A colony of seabirds nests along those steep cliffs every spring.", incorrect: false },
          { text: "The library's staff is updating the digital catalogue this week.", incorrect: false },
          { text: "A bunch of cargo ships were anchored outside the port.", incorrect: true, correction: "A fleet of cargo ships was anchored outside the port.", explanation: "Use a fleet for ships (and a singular verb was anchored)." },
          { text: "He tied a bundle of dry sticks together for the campfire.", incorrect: false },
          { text: "A troop of scouts helped clear the fallen branches from the trail.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l3-r4",
        options: [
          { text: "A crowd of wolves was tracked across the snowy pass by rangers.", incorrect: true, correction: "A pack of wolves was tracked across the snowy pass by rangers.", explanation: "Use a pack for wolves, not a crowd." },
          { text: "The board of directors meets every quarter in Edinburgh.", incorrect: false },
          { text: "A convoy of supply trucks crossed the mountain pass at dawn.", incorrect: false },
          { text: "Because the orchestra was well rehearsed, the finale sounded effortless.", incorrect: false },
          { text: "She arranged a cluster of small lanterns along the garden path.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l3-r5",
        options: [
          { text: "A pride of lions was resting near the dry riverbed.", incorrect: false },
          { text: "The hospital's nursing staff is praised for its dedication.", incorrect: false },
          { text: "A pack of wild horses galloped across the open plain.", incorrect: true, correction: "A herd of wild horses galloped across the open plain.", explanation: "Use a herd for horses and cattle, not a pack." },
          { text: "A batch of warm rye loaves came out of the oven at seven.", incorrect: false },
          { text: "The editorial team has reviewed every footnote in the chapter.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l3-r6",
        options: [
          { text: "A pod of dolphins swam alongside our ferry for ten minutes.", incorrect: false },
          { text: "The jury has asked for another hour to review the evidence.", incorrect: false },
          { text: "A stack of unread reports were piling up on the director's desk.", incorrect: true, correction: "A stack of unread reports was piling up on the director's desk.", explanation: "The head noun is singular (A stack), so use was piling up." },
          { text: "A troupe of acrobats performed in the main square on Saturday.", incorrect: false },
          { text: "Our neighbourhood association is planting twenty young maples.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l3-r7",
        options: [
          { text: "A fleet of yellow taxis were lined up outside the terminal.", incorrect: true, correction: "A fleet of yellow taxis was lined up outside the terminal.", explanation: "A fleet is singular, so use the singular verb was." },
          { text: "The faculty has approved the new curriculum for next autumn.", incorrect: false },
          { text: "We saw a flock of starlings wheeling above the fields at sunset.", incorrect: false },
          { text: "A chest of drawers stood against the bedroom wall.", incorrect: false },
          { text: "The rescue crew is equipped for winter mountain searches.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l3-r8",
        options: [
          { text: "A swarm of locusts damaged several fields along the valley.", incorrect: false },
          { text: "The panel of experts agrees that the bridge needs reinforcement.", incorrect: false },
          { text: "A school of cows blocked the narrow country lane for five minutes.", incorrect: true, correction: "A herd of cows blocked the narrow country lane for five minutes.", explanation: "Use a herd for cows, not a school." },
          { text: "A string of pearls was displayed inside the velvet case.", incorrect: false },
          { text: "The theatre company is touring four northern cities this spring.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l3-r9",
        options: [
          { text: "A range of mountain peaks appeared through the lifting mist.", incorrect: false },
          { text: "The cabin crew is trained to handle emergencies calmly.", incorrect: false },
          { text: "A pod of geese flew low over the frozen marsh.", incorrect: true, correction: "A flock of geese flew low over the frozen marsh.", explanation: "Use a flock (or gaggle) for geese; pod is used for whales or dolphins." },
          { text: "A bundle of old newspapers was tied neatly with twine.", incorrect: false },
          { text: "The audience was unusually attentive throughout the two-hour talk.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l3-r10",
        options: [
          { text: "A colony of ants had built a nest beneath the flat stone.", incorrect: false },
          { text: "The orchestra is performing Beethoven's fifth symphony tonight.", incorrect: false },
          { text: "A set of brass keys were hanging behind the reception desk.", incorrect: true, correction: "A set of brass keys was hanging behind the reception desk.", explanation: "A set is singular, so use the singular verb was." },
          { text: "A gang of builders repaired the harbour wall after the storm.", incorrect: false },
          { text: "The choir has been invited to sing at the winter concert.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle agreement, pronoun consistency, and plural-only collective noun errors in complex clauses.",
    items: [
      {
        id: "nouns-collective-nouns-l4-r1",
        options: [
          { text: "The police are investigating how the antique clock went missing.", incorrect: false },
          { text: "The committee has announced its final decision to the press.", incorrect: false },
          { text: "The number of applicants for the fellowship has doubled since last year.", incorrect: false },
          { text: "The committee has published their recommendations on urban cycling.", incorrect: true, correction: "The committee has published its recommendations on urban cycling.", explanation: "Keep collective-noun agreement consistent: singular verb has pairs with singular its, not their." },
          { text: "Cattle were grazing peacefully along the flooded riverbank.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l4-r2",
        options: [
          { text: "A large number of volunteers were clearing driftwood from the beach.", incorrect: false },
          { text: "The police is appealing for witnesses who saw the van near the port.", incorrect: true, correction: "The police are appealing for witnesses who saw the van near the port.", explanation: "Police is always plural in English and takes a plural verb (are)." },
          { text: "The jury has returned to the courtroom to deliver its verdict.", incorrect: false },
          { text: "In British English, the team are putting on their boots in the dressing room.", incorrect: false },
          { text: "The clergy were invited to attend the civic ceremony in the abbey.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l4-r3",
        options: [
          { text: "The orchestra is tuning their instruments before the conductor enters.", incorrect: true, correction: "The orchestra is tuning its instruments before the conductor enters.", explanation: "Do not mix a singular verb (is tuning) with a plural possessive (their) in the same clause." },
          { text: "The number of regional trains running after midnight remains small.", incorrect: false },
          { text: "Several cattle were moved to higher pasture before the autumn rains.", incorrect: false },
          { text: "Although the audience was small, it responded enthusiastically.", incorrect: false },
          { text: "A number of archival letters have been digitised this semester.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l4-r4",
        options: [
          { text: "The board is reviewing its travel policy at next week's meeting.", incorrect: false },
          { text: "The number of coastal ferries operating in winter have fallen sharply.", incorrect: true, correction: "The number of coastal ferries operating in winter has fallen sharply.", explanation: "The number of takes a singular verb (has fallen), unlike A number of." },
          { text: "The police have cordoned off the square while engineers inspect the wall.", incorrect: false },
          { text: "A panel of independent historians is verifying the provenance of the map.", incorrect: false },
          { text: "Those cattle belong to the dairy farm across the valley.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l4-r5",
        options: [
          { text: "A number of rare manuscripts was damaged when the roof leaked.", incorrect: true, correction: "A number of rare manuscripts were damaged when the roof leaked.", explanation: "A number of + plural noun means several and takes a plural verb (were)." },
          { text: "The choir has chosen its repertoire for the spring tour.", incorrect: false },
          { text: "Police were stationed at every bridge along the marathon route.", incorrect: false },
          { text: "The faculty is divided on whether to extend the evening library hours.", incorrect: false },
          { text: "A herd of Highland cattle was blocking the single-track road.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l4-r6",
        options: [
          { text: "The crew has completed its safety drill ahead of schedule.", incorrect: false },
          { text: "The cattle in the lower meadow was moved before the river rose.", incorrect: true, correction: "The cattle in the lower meadow were moved before the river rose.", explanation: "Cattle is a plural noun and requires a plural verb (were)." },
          { text: "The number of students enrolling in evening workshops is rising.", incorrect: false },
          { text: "In British usage, the family are arguing over where to spend August.", incorrect: false },
          { text: "A fleet of research vessels is mapping the northern seabed.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l4-r7",
        options: [
          { text: "The jury are divided in its opinions about the second witness.", incorrect: true, correction: "The jury are divided in their opinions about the second witness.", explanation: "Match the plural verb are with the plural possessive their." },
          { text: "The police have recovered all three paintings from the warehouse.", incorrect: false },
          { text: "A growing number of commuters are switching to electric bicycles.", incorrect: false },
          { text: "The council is proud of its investment in public libraries.", incorrect: false },
          { text: "Every flock of migrating cranes follows the same coastal corridor.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l4-r8",
        options: [
          { text: "The staff is preparing its annual report for the trustees.", incorrect: false },
          { text: "The number of electric charging stations in town have tripled.", incorrect: true, correction: "The number of electric charging stations in town has tripled.", explanation: "The number of takes a singular verb (has tripled)." },
          { text: "The police are questioning two drivers about the bridge collision.", incorrect: false },
          { text: "A group of visiting botanists is touring the glasshouse today.", incorrect: false },
          { text: "The audience has already taken its seats in the main auditorium.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l4-r9",
        options: [
          { text: "A number of local bakeries are donating loaves to the shelter.", incorrect: false },
          { text: "The company has revised their parental leave guidelines this quarter.", incorrect: true, correction: "The company has revised its parental leave guidelines this quarter.", explanation: "Keep singular agreement consistent: has revised pairs with its, not their." },
          { text: "The cattle were sheltered inside the stone barn during the blizzard.", incorrect: false },
          { text: "The orchestra has earned its reputation through decades of touring.", incorrect: false },
          { text: "Police are advising motorists to avoid the flooded coastal road.", incorrect: false },
        ],
      },
      {
        id: "nouns-collective-nouns-l4-r10",
        options: [
          { text: "The number of historic theatres still operating in the region is small.", incorrect: false },
          { text: "A number of experienced sailors has volunteered to crew the lifeboat.", incorrect: true, correction: "A number of experienced sailors have volunteered to crew the lifeboat.", explanation: "A number of + plural noun takes a plural verb (have volunteered)." },
          { text: "The band is celebrating its twentieth anniversary with a free concert.", incorrect: false },
          { text: "The police have launched an inquiry into the missing archival files.", incorrect: false },
          { text: "A swarm of bees was safely relocated by a local beekeeper.", incorrect: false },
        ],
      },
    ],
  },
];
