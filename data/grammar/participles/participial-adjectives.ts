import type { MistakeLevel } from "@/data/grammar/types";

export const participialAdjectivesLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use -ing adjectives for causes and -ed adjectives for feelings.",
    items: [
      {
        id: "participles-participial-adjectives-l1-r1",
        options: [
          { text: "The maths lesson was boring, so the students felt bored.", incorrect: false },
          { text: "We watched an exciting football match on Saturday.", incorrect: false },
          { text: "I feel tired after walking up the steep hill.", incorrect: false },
          { text: "The directions on the map are very confused.", incorrect: true, correction: "The directions on the map are very confusing.", explanation: "Use confusing (-ing) because the directions cause confusion." },
          { text: "She was surprised when her cousin arrived early.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l1-r2",
        options: [
          { text: "The children were frightening by the loud thunder.", incorrect: true, correction: "The children were frightened by the loud thunder.", explanation: "Use frightened (-ed) to describe how the children felt." },
          { text: "That documentary about whales was really interesting.", incorrect: false },
          { text: "We are excited about our summer trip to Wales.", incorrect: false },
          { text: "Carrying heavy boxes upstairs is tiring work.", incorrect: false },
          { text: "He was amazed by the view from the tower.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l1-r3",
        options: [
          { text: "The news from the coast was surprising to everyone.", incorrect: false },
          { text: "I am interested in learning how to bake bread.", incorrect: false },
          { text: "She felt confused by the new bus timetable.", incorrect: false },
          { text: "That horror story was really frightened.", incorrect: true, correction: "That horror story was really frightening.", explanation: "Use frightening (-ing) because the story causes fear." },
          { text: "The players looked exhausted after the long match.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l1-r4",
        options: [
          { text: "He felt boring during the two-hour waiting room delay.", incorrect: true, correction: "He felt bored during the two-hour waiting room delay.", explanation: "Use bored (-ed) to describe his feeling." },
          { text: "The magic trick was amazing to watch.", incorrect: false },
          { text: "They were thrilled to win front-row concert tickets.", incorrect: false },
          { text: "Reading by the warm fireplace is a relaxing habit.", incorrect: false },
          { text: "My parents were worried about the winter storm.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l1-r5",
        options: [
          { text: "The museum tour was interesting for the whole class.", incorrect: false },
          { text: "She looked relaxed after her weekend by the lake.", incorrect: false },
          { text: "The puzzle was confusing, so we asked for a hint.", incorrect: false },
          { text: "We were very disappointed when the outdoor market closed.", incorrect: false },
          { text: "The long bus ride was very tired for the kids.", incorrect: true, correction: "The long bus ride was very tiring for the kids.", explanation: "Use tiring (-ing) because the bus ride caused tiredness." },
        ],
      },
      {
        id: "participles-participial-adjectives-l1-r6",
        options: [
          { text: "The ending of the novel was very surprising.", incorrect: false },
          { text: "She is interesting in astronomy and night photography.", incorrect: true, correction: "She is interested in astronomy and night photography.", explanation: "Use interested (-ed) to describe how she feels." },
          { text: "He felt embarrassed when he forgot his neighbour's name.", incorrect: false },
          { text: "It was an embarrassing moment during the meeting.", incorrect: false },
          { text: "The noisy traffic outside the window is annoying.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l1-r7",
        options: [
          { text: "The kids were very exciting to open their presents.", incorrect: true, correction: "The kids were very excited to open their presents.", explanation: "Use excited (-ed) to describe the children's feeling." },
          { text: "That loud alarm at six in the morning is irritating.", incorrect: false },
          { text: "I was shocked by the sudden drop in temperature.", incorrect: false },
          { text: "The mountain path looked frightening in the thick fog.", incorrect: false },
          { text: "She felt satisfied after cleaning the whole studio.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l1-r8",
        options: [
          { text: "The comedy show was amusing for both young and old.", incorrect: false },
          { text: "We were amused by the clever puppy at the park.", incorrect: false },
          { text: "The exam results were disappointing for the whole team.", incorrect: false },
          { text: "He was very annoying when the printer stopped working.", incorrect: true, correction: "He was very annoyed when the printer stopped working.", explanation: "Use annoyed (-ed) to describe how he felt." },
          { text: "Taking a warm bath after work is very relaxing.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l1-r9",
        options: [
          { text: "They were amazed by the ancient coins in the glass case.", incorrect: false },
          { text: "The storm last night was really worried for local farmers.", incorrect: true, correction: "The storm last night was really worrying for local farmers.", explanation: "Use worrying (-ing) because the storm caused worry." },
          { text: "I felt relieved when the missing suitcase was found.", incorrect: false },
          { text: "The documentary about ocean explorers was fascinating.", incorrect: false },
          { text: "The students were fascinated by the telescope.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l1-r10",
        options: [
          { text: "The climb up the stone tower was exhausting.", incorrect: false },
          { text: "My cousin felt exhausted after moving all the boxes.", incorrect: false },
          { text: "The instructions on the form were very confusing.", incorrect: false },
          { text: "I was really frustrating because the key wouldn't turn.", incorrect: true, correction: "I was really frustrated because the key wouldn't turn.", explanation: "Use frustrated (-ed) to describe your feeling." },
          { text: "Waiting in a slow airport queue is a frustrating experience.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use past-participle adjectives for affected objects and -ing/-ed adjectives after linking verbs.",
    items: [
      {
        id: "participles-participial-adjectives-l2-r1",
        options: [
          { text: "The damaged road is closed until Friday morning.", incorrect: false },
          { text: "Sweep up the fallen leaves from the front steps.", incorrect: false },
          { text: "She drank a cup of cooled boiled water after the hike.", incorrect: false },
          { text: "Please be careful around the breaking window in the shed.", incorrect: true, correction: "Please be careful around the broken window in the shed.", explanation: "Use the past participle broken to describe a window that is already damaged." },
          { text: "The runners looked exhausted at the finish line.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l2-r2",
        options: [
          { text: "They skated across the frozen pond behind the barn.", incorrect: false },
          { text: "He tried to open the locking door with the wrong key.", incorrect: true, correction: "He tried to open the locked door with the wrong key.", explanation: "Use the past participle locked to describe the state of the door." },
          { text: "Watch out for the boiling water in that silver kettle.", incorrect: false },
          { text: "The guests seemed delighted by the homemade apple pie.", incorrect: false },
          { text: "We followed the painted arrows along the forest trail.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l2-r3",
        options: [
          { text: "The bakery smelled wonderful with freshly baked bread.", incorrect: false },
          { text: "She put a bandage on the scraped knee.", incorrect: false },
          { text: "The lost suitcase was returned to the hotel reception.", incorrect: false },
          { text: "He threw away the burning toast before making more.", incorrect: true, correction: "He threw away the burnt toast before making more.", explanation: "Use the past participle burnt (or burned) for toast that has already been ruined by heat." },
          { text: "The audience looked thrilled when the orchestra returned.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l2-r4",
        options: [
          { text: "We couldn't sit on the breaking bench near the pond.", incorrect: true, correction: "We couldn't sit on the broken bench near the pond.", explanation: "Use the past participle broken for an object in a damaged state." },
          { text: "The falling snow soon covered the cobblestones.", incorrect: false },
          { text: "She kept the written receipt inside her wallet.", incorrect: false },
          { text: "The tired hiker sat down on a flat rock.", incorrect: false },
          { text: "That glowing lantern guided us back to the cabin.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l2-r5",
        options: [
          { text: "The mechanic replaced the cracked mirror on the van.", incorrect: false },
          { text: "He poured melted butter over the warm potatoes.", incorrect: false },
          { text: "She found a hiding key under the ceramic flower pot.", incorrect: true, correction: "She found a hidden key under the ceramic flower pot.", explanation: "Use the past participle hidden for something that was concealed." },
          { text: "The smiling host welcomed everyone at the door.", incorrect: false },
          { text: "They felt encouraged by the warm applause.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l2-r6",
        options: [
          { text: "The police recovered the stolen bicycle near the station.", incorrect: false },
          { text: "We bought a bag of freezing peas at the corner shop.", incorrect: true, correction: "We bought a bag of frozen peas at the corner shop.", explanation: "Use the past participle frozen for food that has been preserved by freezing." },
          { text: "The melting snow made the mountain path muddy.", incorrect: false },
          { text: "She looked puzzled as she read the old timetable.", incorrect: false },
          { text: "That barking dog belongs to our neighbour.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l2-r7",
        options: [
          { text: "He repaired the tearing pocket on his winter jacket.", incorrect: true, correction: "He repaired the torn pocket on his winter jacket.", explanation: "Use the past participle torn to describe a pocket that already has a rip." },
          { text: "The ringing phone woke everyone up at seven.", incorrect: false },
          { text: "She read a translated poem from an old magazine.", incorrect: false },
          { text: "The children seemed fascinated by the model railway.", incorrect: false },
          { text: "A parked delivery van blocked the narrow lane.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l2-r8",
        options: [
          { text: "The chef served roasted vegetables with garlic and herbs.", incorrect: false },
          { text: "The crowded ferry departed ten minutes late.", incorrect: false },
          { text: "We drank hot tea to warm up in the freezing wind.", incorrect: false },
          { text: "She folded the washing clothes and put them in the drawer.", incorrect: true, correction: "She folded the washed clothes and put them in the drawer.", explanation: "Use the past participle washed for clothes that have already been cleaned." },
          { text: "His inspiring speech motivated the whole group.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l2-r9",
        options: [
          { text: "The folded map fit neatly into his coat pocket.", incorrect: false },
          { text: "They walked past a ruining castle on the hill.", incorrect: true, correction: "They walked past a ruined castle on the hill.", explanation: "Use the past participle ruined to describe a building in ruins." },
          { text: "The rising sun turned the harbour clouds pink.", incorrect: false },
          { text: "He sounded disappointed when the match was postponed.", incorrect: false },
          { text: "We enjoyed a quiet evening beside the crackling fire.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l2-r10",
        options: [
          { text: "The framed painting hung above the wooden desk.", incorrect: false },
          { text: "She comforted the crying child at the playground.", incorrect: false },
          { text: "The polished floor shone brightly in the morning sun.", incorrect: false },
          { text: "He signed the printing contract with a blue pen.", incorrect: true, correction: "He signed the printed contract with a blue pen.", explanation: "Use the past participle printed to describe a document that has already been printed." },
          { text: "The visitors looked impressed by the stone bridge.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Distinguish ongoing (-ing) from completed (-ed) states in non-emotion pairs and longer sentences.",
    items: [
      {
        id: "participles-participial-adjectives-l3-r1",
        options: [
          { text: "A growing city often needs better public transport.", incorrect: false },
          { text: "Both of her grown children live in different countries now.", incorrect: false },
          { text: "Because the streets were crowded, we walked along the canal.", incorrect: false },
          { text: "The council is tackling a grown problem with illegal parking.", incorrect: true, correction: "The council is tackling a growing problem with illegal parking.", explanation: "Use the -ing adjective growing for a problem that is currently increasing." },
          { text: "Our tour guide is an amusing storyteller who knows local legends.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l3-r2",
        options: [
          { text: "The falling rain made the steep stone steps slippery.", incorrect: false },
          { text: "A developing coastal town needs careful planning for new roads.", incorrect: false },
          { text: "She is a grown woman who can make her own career choices.", incorrect: false },
          { text: "We cleared the falling branches that had blocked the gate overnight.", incorrect: true, correction: "We cleared the fallen branches that had blocked the gate overnight.", explanation: "Use fallen (-ed/irregular) for branches already lying on the ground." },
          { text: "Although the manual looked intimidating, the steps were straightforward.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l3-r3",
        options: [
          { text: "The expanding museum now hosts two international exhibitions at once.", incorrect: false },
          { text: "He is an annoying colleague because he interrupts every meeting.", incorrect: false },
          { text: "The completed bridge will shorten the commute by twenty minutes.", incorrect: false },
          { text: "A grown number of cyclists use the river path every morning.", incorrect: true, correction: "A growing number of cyclists use the river path every morning.", explanation: "Use growing (-ing) for a number that is increasing." },
          { text: "Once the power returned, the guests felt visibly relieved.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l3-r4",
        options: [
          { text: "The reserved seats in the front row are for guest speakers.", incorrect: false },
          { text: "We saw a sinking boat that had been abandoned on the mudflats.", incorrect: true, correction: "We saw a sunken boat that had been abandoned on the mudflats.", explanation: "Use sunken (not sinking) for a boat already resting underwater or on the mudflats." },
          { text: "The rising tide slowly covered the lower rocks along the bay.", incorrect: false },
          { text: "She remained remarkably composed even when the microphone failed.", incorrect: false },
          { text: "The revised timetable takes effect on the first Monday of May.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l3-r5",
        options: [
          { text: "The faded ink on the nineteenth-century map was hard to read.", incorrect: false },
          { text: "Although the climb was demanding, the summit view was rewarding.", incorrect: false },
          { text: "She handed the clerk a signing form before boarding the ferry.", incorrect: true, correction: "She handed the clerk a signed form before boarding the ferry.", explanation: "Use the past participle signed for a form that already has a signature." },
          { text: "The whistling wind kept rattling the loose attic shutter.", incorrect: false },
          { text: "He felt overwhelmed by the amount of paperwork on his first day.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l3-r6",
        options: [
          { text: "The abandoned lighthouse has stood empty since the 1970s.", incorrect: false },
          { text: "They followed the winding river until they reached the stone mill.", incorrect: false },
          { text: "He put the charging battery back into the camera after three hours.", incorrect: true, correction: "He put the charged battery back into the camera after three hours.", explanation: "Use the past participle charged for a battery that has finished charging." },
          { text: "The audience was captivated by the cellist's expressive playing.", incorrect: false },
          { text: "Freshly ground coffee beans filled the small café with a rich aroma.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l3-r7",
        options: [
          { text: "The shrinking glacier has been photographed every summer since 1990.", incorrect: false },
          { text: "We walked through a deserted village high in the limestone hills.", incorrect: false },
          { text: "She bought a sewing machine to repair her torn curtains.", incorrect: false },
          { text: "The repairing roof no longer leaks during heavy autumn rain.", incorrect: true, correction: "The repaired roof no longer leaks during heavy autumn rain.", explanation: "Use the past participle repaired for a roof whose repairs are complete." },
          { text: "That convincing argument persuaded several undecided board members.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l3-r8",
        options: [
          { text: "The ageing wooden pier needs stronger support beams.", incorrect: false },
          { text: "He wore a freshly ironing linen shirt to the evening reception.", incorrect: true, correction: "He wore a freshly ironed linen shirt to the evening reception.", explanation: "Use the past participle ironed for a shirt that has already been pressed." },
          { text: "The chosen candidate has ten years of experience in urban planning.", incorrect: false },
          { text: "We heard the comforting sound of rain on the tin roof.", incorrect: false },
          { text: "The injured cyclist was helped to a nearby bench.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l3-r9",
        options: [
          { text: "The spreading fire was quickly contained by local volunteers.", incorrect: false },
          { text: "She placed the dried herbs into labelled glass jars.", incorrect: false },
          { text: "The forgetting umbrella stayed behind the library door for days.", incorrect: true, correction: "The forgotten umbrella stayed behind the library door for days.", explanation: "Use the past participle forgotten for an umbrella that someone left behind." },
          { text: "His encouraging remarks helped the nervous interns relax.", incorrect: false },
          { text: "The shaded courtyard stayed cool even at midday.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l3-r10",
        options: [
          { text: "The drifting mist made the coastal cliffs look mysterious.", incorrect: false },
          { text: "She opened the sealed envelope and read the invitation.", incorrect: false },
          { text: "The missing ledger was found in a locked cabinet.", incorrect: false },
          { text: "We admired the carving wooden ceiling in the historic hall.", incorrect: true, correction: "We admired the carved wooden ceiling in the historic hall.", explanation: "Use the past participle carved for a ceiling that was shaped by woodcarvers." },
          { text: "The reassuring announcement calmed everyone in the departure lounge.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle errors in compound participial adjectives and nuanced -ing/-ed modifiers.",
    items: [
      {
        id: "participles-participial-adjectives-l4-r1",
        options: [
          { text: "The well-written manual explains complex procedures in clear steps.", incorrect: false },
          { text: "This fast-growing coastal town has doubled its ferry service.", incorrect: false },
          { text: "The museum unveiled a newly restored sixteenth-century tapestry.", incorrect: false },
          { text: "The critic praised the well-writing screenplay for its natural dialogue.", incorrect: true, correction: "The critic praised the well-written screenplay for its natural dialogue.", explanation: "Use the passive past participle written in the compound adjective well-written." },
          { text: "The thought-provoking documentary sparked a lively panel discussion.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l4-r2",
        options: [
          { text: "The long-awaited bridge finally opened to cyclists this morning.", incorrect: false },
          { text: "They crossed a newly-painting wooden footbridge above the canal.", incorrect: true, correction: "They crossed a newly painted wooden footbridge above the canal.", explanation: "Use the past participle painted because the bridge received the paint." },
          { text: "A hand-woven woollen rug covered the stone floor of the study.", incorrect: false },
          { text: "The far-reaching reforms changed how rural clinics share records.", incorrect: false },
          { text: "She offered a well-balanced assessment of both architectural plans.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l4-r3",
        options: [
          { text: "The curator guarded a closely-guarding collection of medieval charts.", incorrect: true, correction: "The curator guarded a closely guarded collection of medieval charts.", explanation: "Use the past participle guarded because the collection is protected by someone." },
          { text: "Even experienced mountaineers found the sudden whiteout disorienting.", incorrect: false },
          { text: "The hard-working volunteers cleared the entire harbour promenade.", incorrect: false },
          { text: "A solar-powered weather station now transmits hourly readings.", incorrect: false },
          { text: "The soft-spoken professor answered every question with patience.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l4-r4",
        options: [
          { text: "The widely respected archaeologist gave the opening keynote.", incorrect: false },
          { text: "An unexpected delay at customs forced us to rebook the ferry.", incorrect: false },
          { text: "The chef refused to serve the overcooking salmon to his guests.", incorrect: true, correction: "The chef refused to serve the overcooked salmon to his guests.", explanation: "Use the past participle overcooked for food that has been cooked too long." },
          { text: "Her time-saving shortcut reduced data entry by half.", incorrect: false },
          { text: "The deeply rooted oak resisted even the fiercest autumn gales.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l4-r5",
        options: [
          { text: "The freshly brewed espresso filled the quiet room with warmth.", incorrect: false },
          { text: "A slow-moving freight train delayed traffic at the level crossing.", incorrect: false },
          { text: "That thought-provoked essay challenged several outdated assumptions.", incorrect: true, correction: "That thought-provoking essay challenged several outdated assumptions.", explanation: "Use the active -ing form thought-provoking because the essay provokes thought." },
          { text: "The poorly lit stairwell needed brighter ceiling lamps.", incorrect: false },
          { text: "She bought a custom-made leather case for her vintage camera.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l4-r6",
        options: [
          { text: "The record-breaking swimmer received a standing ovation.", incorrect: false },
          { text: "An unexpecting snowstorm closed the mountain pass in early October.", incorrect: true, correction: "An unexpected snowstorm closed the mountain pass in early October.", explanation: "Use unexpected (-ed) for an event that was not expected by people." },
          { text: "The richly illustrated atlas remains our favourite reference book.", incorrect: false },
          { text: "A mouth-watering aroma drifted from the corner pastry shop.", incorrect: false },
          { text: "The carefully worded statement avoided taking sides in the dispute.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l4-r7",
        options: [
          { text: "The heart-breaking news of the theatre's closure saddened the town.", incorrect: false },
          { text: "A newly discovered manuscript was added to the university archive.", incorrect: false },
          { text: "The long-waiting train timetable was finally published online.", incorrect: true, correction: "The long-awaited train timetable was finally published online.", explanation: "Use the passive past participle long-awaited because people had been waiting for it." },
          { text: "His quick-thinking response prevented a serious kitchen fire.", incorrect: false },
          { text: "The frost-covered meadow sparkled under the early winter sun.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l4-r8",
        options: [
          { text: "The eye-catching poster outside the gallery drew dozens of visitors.", incorrect: false },
          { text: "A well-organised archive saves researchers hours of searching.", incorrect: false },
          { text: "The breaking-down delivery van blocked the narrow harbour road.", incorrect: true, correction: "The broken-down delivery van blocked the narrow harbour road.", explanation: "Use the past participle broken-down for a vehicle that has stopped working." },
          { text: "The softly spoken announcement was barely audible over the wind.", incorrect: false },
          { text: "She wore a brightly coloured woollen shawl over her coat.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l4-r9",
        options: [
          { text: "The award-winning novelist will read from her latest book tonight.", incorrect: false },
          { text: "A poorly-preparing presenter often loses the audience's attention.", incorrect: true, correction: "A poorly prepared presenter often loses the audience's attention.", explanation: "Use the past participle prepared in the compound modifier poorly prepared." },
          { text: "The snow-capped peaks appeared clearly above the morning mist.", incorrect: false },
          { text: "Their ground-breaking research reshaped how engineers design sea walls.", incorrect: false },
          { text: "The tightly sealed jar kept the dried figs fresh all winter.", incorrect: false },
        ],
      },
      {
        id: "participles-participial-adjectives-l4-r10",
        options: [
          { text: "The densely populated district now has two new pedestrian parks.", incorrect: false },
          { text: "A breath-taking panorama stretched from the lighthouse to the cape.", incorrect: false },
          { text: "The home-growing tomatoes tasted far sweeter than store-bought ones.", incorrect: true, correction: "The home-grown tomatoes tasted far sweeter than store-bought ones.", explanation: "Use the past participle home-grown because the tomatoes were grown at home." },
          { text: "The widely cited study confirmed our earlier coastal measurements.", incorrect: false },
          { text: "A fast-flowing stream runs behind the restored stone mill.", incorrect: false },
        ],
      },
    ],
  },
];
