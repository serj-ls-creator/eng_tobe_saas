import type { MistakeLevel, MistakeOption, MistakeRound } from "@/data/grammar/types";

type CorrectSentences = [string, string, string, string];

function question(
  id: string,
  correctSentences: CorrectSentences,
  incorrectSentence: string,
  incorrectIndex: number,
  correction: string,
  explanation: string,
): MistakeRound {
  const sentences = [...correctSentences];
  sentences.splice(incorrectIndex, 0, incorrectSentence);
  const options: MistakeOption[] = sentences.map((text, index) => index === incorrectIndex
    ? { text, incorrect: true, correction, explanation }
    : { text, incorrect: false });
  return { id, options };
}

export const verbsFollowedBothFormsMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Recognise correct gerund and to-infinitive forms after start, begin, continue, like and love.",
    items: [
      question("gerunds-infinitives-verbs-followed-both-forms-l1-r1", [
        "It started raining just as we reached the station.",
        "I like to walk along the river before breakfast.",
        "The children began building a tower from wooden blocks.",
        "She continued to read while the others packed their bags.",
      ], "He started to fixing the loose handle before the guests arrived.", 0, "He started fixing the loose handle before the guests arrived.", "After start, use either a gerund or a to-infinitive: started fixing or started to fix."),
      question("gerunds-infinitives-verbs-followed-both-forms-l1-r2", [
        "We began to prepare dinner when the first guests arrived.",
        "She loves listening to old jazz records on Sunday mornings.",
        "The baby continued sleeping through the noise outside.",
        "They like to visit the market before it gets crowded.",
      ], "I began to learning the guitar during the summer holidays.", 1, "I began learning the guitar during the summer holidays.", "After begin, use either a gerund or a to-infinitive, not to + gerund."),
      question("gerunds-infinitives-verbs-followed-both-forms-l1-r3", [
        "The machine started to make a faint clicking sound.",
        "He likes cooking a large meal for his friends.",
        "Our neighbours began to decorate their new flat last week.",
        "The audience continued listening as the speaker answered questions.",
      ], "Maya continued to practised the piano after dinner.", 2, "Maya continued to practise the piano after dinner.", "Continue can take a to-infinitive or a gerund; after to, use the base verb."),
      question("gerunds-infinitives-verbs-followed-both-forms-l1-r4", [
        "I love to watch the boats come into the harbour.",
        "The rain began falling shortly after the match started.",
        "They continued to work until the final boxes were packed.",
        "She likes painting small watercolours in her spare time.",
      ], "The dog started barking to when the delivery van stopped outside.", 3, "The dog started barking when the delivery van stopped outside.", "Start takes a gerund directly or a to-infinitive; do not put to after the gerund."),
      question("gerunds-infinitives-verbs-followed-both-forms-l1-r5", [
        "The class began discussing the story after reading the final chapter.",
        "We like to take the coastal path when the weather is clear.",
        "She continued to smile although she was tired.",
        "He loves learning new recipes from his grandmother.",
      ], "The old computer began to making a strange noise during the update.", 4, "The old computer began making a strange noise during the update.", "After begin, use a gerund or a to-infinitive: began making or began to make."),
      question("gerunds-infinitives-verbs-followed-both-forms-l1-r6", [
        "They started to paint the hallway after moving the furniture.",
        "I like reading a few pages before I go to sleep.",
        "The guests continued talking after the music stopped.",
        "She loves to cycle along the canal in the early morning.",
      ], "We continued to watched the match after the lights came back on.", 0, "We continued to watch the match after the lights came back on.", "After continue to, use the base verb, not the past form."),
      question("gerunds-infinitives-verbs-followed-both-forms-l1-r7", [
        "The film began to show just as we found our seats.",
        "My brother likes repairing old radios at the weekend.",
        "They continued to wait beneath the shelter until the bus arrived.",
        "She loves to bake bread for the family on Fridays.",
      ], "The students began to wrote their answers when the bell rang.", 1, "The students began to write their answers when the bell rang.", "Use the base form after to: began to write. Began writing is also correct."),
      question("gerunds-infinitives-verbs-followed-both-forms-l1-r8", [
        "He continued working despite the noisy construction outside.",
        "I love to spend quiet afternoons in the botanical garden.",
        "The engine started to vibrate when the car reached a higher speed.",
        "We began looking for the missing key in the kitchen.",
      ], "Our team started to practising in the hall before the tournament.", 2, "Our team started practising in the hall before the tournament.", "After start, use a gerund or a to-infinitive, not to + gerund."),
      question("gerunds-infinitives-verbs-followed-both-forms-l1-r9", [
        "The children like to draw pictures while they wait for lunch.",
        "She began learning Spanish with an evening class.",
        "The dog continued to sleep beside the warm radiator.",
        "We love exploring the small villages along the coast.",
      ], "He continued to speaking even after the microphone was switched off.", 3, "He continued speaking even after the microphone was switched off.", "Continue takes a gerund or a to-infinitive; do not use to + gerund."),
      question("gerunds-infinitives-verbs-followed-both-forms-l1-r10", [
        "The shop began to sell locally made pottery last month.",
        "I like listening to the birds from my bedroom window.",
        "They continued to explore the old railway tunnel with a guide.",
        "Nora loves to collect postcards from the places she visits.",
      ], "The children started to building a snowman in the garden.", 4, "The children started building a snowman in the garden.", "After start, use either a gerund or a to-infinitive, not to + gerund."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use both forms correctly after start, begin and continue, and compare like, love, hate and prefer.",
    items: [
      question("gerunds-infinitives-verbs-followed-both-forms-l2-r1", [
        "She hates to drive through the city centre at rush hour.",
        "The technicians began testing the backup system before the launch.",
        "He prefers to travel by train when he has enough time.",
        "I love walking along the beach after a storm.",
      ], "They continued to checked each window before locking the building.", 0, "They continued to check each window before locking the building.", "After continue to, use the base verb. Continued checking is also correct."),
      question("gerunds-infinitives-verbs-followed-both-forms-l2-r2", [
        "We prefer to book our tickets several weeks in advance.",
        "The orchestra began rehearsing the new piece after lunch.",
        "I hate waiting in long queues at the post office.",
        "He likes to plan his route before setting out.",
      ], "The seedlings started to growing quickly after the warm weather arrived.", 1, "The seedlings started growing quickly after the warm weather arrived.", "Start takes a gerund or a to-infinitive; to + gerund is incorrect."),
      question("gerunds-infinitives-verbs-followed-both-forms-l2-r3", [
        "Mina loves to photograph old buildings in the morning light.",
        "The audience continued listening as the questions became more detailed.",
        "They prefer walking to the station rather than waiting for a taxi.",
        "My father began collecting maps when he was at university.",
      ], "The committee started to discussing the revised budget after the break.", 2, "The committee started discussing the revised budget after the break.", "After start, use a gerund or a to-infinitive, not to + gerund."),
      question("gerunds-infinitives-verbs-followed-both-forms-l2-r4", [
        "She prefers to read the instructions before assembling the furniture.",
        "We began to notice a change in the colour of the water.",
        "He loves working with wood in his garden workshop.",
        "The driver continued to follow the marked diversion signs.",
      ], "The neighbours began to argued about where to put the new fence.", 3, "The neighbours began to argue about where to put the new fence.", "Use the base verb after to: began to argue. Began arguing is also possible."),
      question("gerunds-infinitives-verbs-followed-both-forms-l2-r5", [
        "They hate to leave a project unfinished at the end of the day.",
        "The river started rising after several hours of heavy rain.",
        "We like to keep a paper copy of important travel documents.",
        "She continued practising the difficult passage until it felt natural.",
      ], "The software began to running more slowly after the update.", 4, "The software began running more slowly after the update.", "Begin takes a gerund or a to-infinitive; do not use to + gerund."),
      question("gerunds-infinitives-verbs-followed-both-forms-l2-r6", [
        "He prefers working in the morning when the office is quiet.",
        "The speaker began to describe the plans for the new centre.",
        "I love to read travel writing on the train.",
        "They continued discussing the proposal after the meeting ended.",
      ], "The team continued to prepared for the final while the rain fell.", 0, "The team continued to prepare for the final while the rain fell.", "After continue to, use the base form prepare."),
      question("gerunds-infinitives-verbs-followed-both-forms-l2-r7", [
        "The children hate to tidy their room before visitors arrive.",
        "She began to reconsider her decision after speaking to the adviser.",
        "We prefer cycling on quiet roads outside the town.",
        "He loves to cook for friends who visit at the weekend.",
      ], "The company started to offered evening classes at its new branch.", 1, "The company started to offer evening classes at its new branch.", "After start to, use the base verb. Started offering is also grammatical."),
      question("gerunds-infinitives-verbs-followed-both-forms-l2-r8", [
        "The concert began to draw a larger audience after the positive review.",
        "She likes to keep her notes in a separate folder.",
        "The dog started to bark when someone knocked at the back door.",
        "We continued to compare the two estimates before choosing a supplier.",
      ], "He began to writing a list of questions for the interview.", 2, "He began writing a list of questions for the interview.", "Begin takes a gerund or a to-infinitive; to + gerund is incorrect."),
      question("gerunds-infinitives-verbs-followed-both-forms-l2-r9", [
        "I prefer to check the map before taking an unfamiliar road.",
        "The children began laughing when the puppet appeared.",
        "She hates to make decisions without enough information.",
        "They continued to repair the roof despite the strong wind.",
      ], "The old clock continued to chimed after midnight.", 3, "The old clock continued to chime after midnight.", "After continue to, use the base form chime."),
      question("gerunds-infinitives-verbs-followed-both-forms-l2-r10", [
        "He loves learning about the plants that grow in the valley.",
        "The two teams started to exchange ideas during the workshop.",
        "We like to arrive early enough to find a parking space.",
        "She continued editing the article until the deadline.",
      ], "I prefer taking the train than drive through the mountain pass.", 4, "I prefer taking the train to driving through the mountain pass.", "Use prefer A to B; when both activities are expressed as verbs, use gerunds in parallel."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Check parallel forms and complements after verbs that can take either a gerund or a to-infinitive.",
    items: [
      question("gerunds-infinitives-verbs-followed-both-forms-l3-r1", [
        "The repair crew began to replace the damaged panels at dawn.",
        "I prefer working from home to commuting across the city every day.",
        "They continued negotiating until both sides accepted the revised terms.",
        "She likes to keep a detailed record of every expense.",
      ], "He started to reviewing the contract before the meeting began.", 0, "He started reviewing the contract before the meeting began.", "Start takes a gerund or a to-infinitive; to + gerund is incorrect."),
      question("gerunds-infinitives-verbs-followed-both-forms-l3-r2", [
        "The committee began discussing the options after the independent report arrived.",
        "We prefer to travel outside the school holidays whenever possible.",
        "She continued to question the assumptions behind the initial estimate.",
        "He loves repairing old cameras, although replacement parts are hard to find.",
      ], "They began to considered several alternative routes through the hills.", 1, "They began to consider several alternative routes through the hills.", "After begin to, use the base form. Began considering is also correct."),
      question("gerunds-infinitives-verbs-followed-both-forms-l3-r3", [
        "The software started responding more quickly after the memory was cleared.",
        "I hate to interrupt, but the last train leaves in ten minutes.",
        "The applicants continued to complete the forms after the instructions changed.",
        "She prefers reading the original article to relying on a short summary.",
      ], "The researcher continued to analysing the samples late into the evening.", 2, "The researcher continued analysing the samples late into the evening.", "Continue takes a gerund or a to-infinitive; to + gerund is incorrect."),
      question("gerunds-infinitives-verbs-followed-both-forms-l3-r4", [
        "The archivist likes to label each box before moving it to storage.",
        "They began to question whether the figures included transport costs.",
        "He loves discussing local history with visitors to the museum.",
        "We continued to revise the schedule after receiving new information.",
      ], "The machine started to making a high-pitched sound during the test.", 3, "The machine started making a high-pitched sound during the test.", "Start may take a gerund or a to-infinitive; do not use to + gerund."),
      question("gerunds-infinitives-verbs-followed-both-forms-l3-r5", [
        "She prefers to discuss sensitive issues in person rather than by email.",
        "The witness began recalling details that he had forgotten earlier.",
        "We hate waiting for a decision when a deadline is close.",
        "The council continued to review the plan after the public meeting.",
      ], "The orchestra began to rehearsing the new work several weeks before the concert.", 4, "The orchestra began rehearsing the new work several weeks before the concert.", "Begin takes a gerund or a to-infinitive, not to + gerund."),
      question("gerunds-infinitives-verbs-followed-both-forms-l3-r6", [
        "The team continued to investigate the cause of the unexpected shutdown.",
        "I like to prepare a list before I go to the market.",
        "The engine started vibrating when the vehicle reached the bridge.",
        "They prefer staying in a small hotel to camping in the rain.",
      ], "She continued to organised the records after the office had closed.", 0, "She continued to organise the records after the office had closed.", "After continue to, use the base verb. Continued organising is also correct."),
      question("gerunds-infinitives-verbs-followed-both-forms-l3-r7", [
        "The audience began to applaud as the final performer left the stage.",
        "He loves to work with volunteers from different backgrounds.",
        "The council prefers repairing the footpath to closing it for the season.",
        "The researchers continued collecting samples after the tide went out.",
      ], "We began to discussed the revised figures once the accountant arrived.", 1, "We began to discuss the revised figures once the accountant arrived.", "After begin to, use the base verb. Began discussing is also correct."),
      question("gerunds-infinitives-verbs-followed-both-forms-l3-r8", [
        "The children continued to play outside until the streetlights came on.",
        "She prefers walking to the station rather than waiting for the bus.",
        "He likes to review the agenda before each committee meeting.",
        "The volunteers began sorting the donated books by subject.",
      ], "The company started to expanding into smaller regional markets last year.", 2, "The company started expanding into smaller regional markets last year.", "Start takes a gerund or a to-infinitive; to + gerund is incorrect."),
      question("gerunds-infinitives-verbs-followed-both-forms-l3-r9", [
        "The students hate to memorise dates without understanding their context.",
        "The panel began examining the proposal after the public comments closed.",
        "She continued to speak even after the chair had called for a break.",
        "I prefer listening to the recording to reading a transcript.",
      ], "The team continued to searched for a solution after the first trial failed.", 3, "The team continued to search for a solution after the first trial failed.", "After continue to, use the base verb search."),
      question("gerunds-infinitives-verbs-followed-both-forms-l3-r10", [
        "The service began operating on a reduced timetable during the repairs.",
        "He likes to explain the route before the group sets off.",
        "They prefer discussing the plan in person to exchanging long emails.",
        "She continued to practise until she could play the passage accurately.",
      ], "The client started to requesting changes after the design was approved.", 4, "The client started requesting changes after the design was approved.", "Start takes a gerund or a to-infinitive, not to + gerund."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Apply both-form patterns in complex sentences and use parallel gerund or infinitive structures accurately.",
    items: [
      question("gerunds-infinitives-verbs-followed-both-forms-l4-r1", [
        "The review began by comparing the original plans with the completed building.",
        "She prefers to negotiate directly rather than communicate through an intermediary.",
        "The organisation continued to provide support after the trial period ended.",
        "He likes reading the source material before forming an opinion.",
      ], "The machine started to operating normally once the pressure stabilised.", 0, "The machine started operating normally once the pressure stabilised.", "Start can be followed by a gerund or a to-infinitive, but not to + gerund."),
      question("gerunds-infinitives-verbs-followed-both-forms-l4-r2", [
        "The board continued to examine the figures despite the interruption.",
        "I prefer working through a problem carefully to guessing at an answer.",
        "The witness began to explain why the original statement was incomplete.",
        "They love to explore the history behind the buildings they restore.",
      ], "She continued to reconsidering the offer after speaking with her adviser.", 1, "She continued reconsidering the offer after speaking with her adviser.", "Continue takes a gerund or a to-infinitive; do not use to + gerund."),
      question("gerunds-infinitives-verbs-followed-both-forms-l4-r3", [
        "The investigation began with a review of all correspondence from that period.",
        "We prefer to retain the original layout rather than introduce an unnecessary redesign.",
        "He continued documenting the changes so that the next team could follow the process.",
        "She likes to verify each reference before submitting an article.",
      ], "The chair began to outlined the reasons for rejecting the amendment.", 2, "The chair began to outline the reasons for rejecting the amendment.", "After begin to, use the base form outline. Began outlining is also correct."),
      question("gerunds-infinitives-verbs-followed-both-forms-l4-r4", [
        "The company started to phase out the older equipment in stages.",
        "The researchers continued monitoring the readings throughout the night.",
        "He prefers checking the original source to relying on a second-hand account.",
        "I love to discuss how the design changed during the project.",
      ], "The committee continued to examined each application against the published criteria.", 3, "The committee continued to examine each application against the published criteria.", "After continue to, use the base form examine."),
      question("gerunds-infinitives-verbs-followed-both-forms-l4-r5", [
        "She prefers to address the issue now rather than allow it to grow more serious.",
        "The orchestra began rehearsing the revised arrangement after the conductor arrived.",
        "They continued to operate the service while the replacement system was tested.",
        "He likes working with a printed copy when checking detailed figures.",
      ], "The council started to considering proposals from residents in nearby streets.", 4, "The council started considering proposals from residents in nearby streets.", "Start takes a gerund or a to-infinitive; to + gerund is incorrect."),
      question("gerunds-infinitives-verbs-followed-both-forms-l4-r6", [
        "The team continued to question whether the sample represented the wider population.",
        "She loves to work with archives that have not yet been catalogued.",
        "I prefer checking the figures twice to correcting an avoidable mistake later.",
        "The proposal began to attract support after the costs were published.",
      ], "He continued to analysed the results after the rest of the group had left.", 0, "He continued to analyse the results after the rest of the group had left.", "After continue to, use the base verb analyse. Continued analysing is also correct."),
      question("gerunds-infinitives-verbs-followed-both-forms-l4-r7", [
        "The debate began to focus on the long-term effect of the new policy.",
        "We prefer working with the local team to managing the project remotely.",
        "She likes to make a detailed note of any changes to the schedule.",
        "The organisation continued supporting families after the emergency appeal ended.",
      ], "The review began to identifying several gaps in the original safety plan.", 1, "The review began identifying several gaps in the original safety plan.", "Begin takes a gerund or a to-infinitive; to + gerund is incorrect."),
      question("gerunds-infinitives-verbs-followed-both-forms-l4-r8", [
        "The director continued to insist that all claims be checked independently.",
        "They prefer to communicate in writing when an agreement needs a clear record.",
        "The staff began arranging the hall as soon as the event was confirmed.",
        "I love learning how local communities preserve their traditions.",
      ], "The staff began to arranging the hall as soon as the event was confirmed.", 2, "The staff began arranging the hall as soon as the event was confirmed.", "Begin takes a gerund or a to-infinitive; do not use to + gerund."),
      question("gerunds-infinitives-verbs-followed-both-forms-l4-r9", [
        "She continued to challenge assumptions that had never been properly tested.",
        "We prefer reading the original testimony to relying on a brief summary.",
        "The machine began making an irregular sound after the pressure dropped.",
        "He likes to consider several possible explanations before reaching a conclusion.",
      ], "They continued to reviewed the evidence until the hearing resumed.", 3, "They continued to review the evidence until the hearing resumed.", "After continue to, use the base form review."),
      question("gerunds-infinitives-verbs-followed-both-forms-l4-r10", [
        "The service began to run more reliably after the network was upgraded.",
        "She prefers discussing the details face to face to exchanging messages.",
        "They continued working while the final safety checks were completed.",
        "I like to keep a record of decisions made during the consultation.",
      ], "The researchers started to examining the results before the trial had ended.", 4, "The researchers started examining the results before the trial had ended.", "Start takes a gerund or a to-infinitive, not to + gerund."),
    ],
  },
];
