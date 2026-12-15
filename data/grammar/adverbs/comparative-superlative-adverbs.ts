import type { MistakeLevel } from "@/data/grammar/types";

export const comparativeSuperlativeAdverbsLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use -er/-est for short adverbs, more/most for -ly adverbs, and irregular forms like better and worse.",
    items: [
      {
        id: "adverbs-comparative-superlative-adverbs-l1-r1",
        options: [
          { text: "A car usually travels faster than a bicycle.", incorrect: false },
          { text: "Please speak more slowly so everyone can follow.", incorrect: false },
          { text: "Lena sings better than I do.", incorrect: false },
          { text: "She drives more careful than her brother.", incorrect: true, correction: "She drives more carefully than her brother.", explanation: "Use the adverb carefully to describe the action verb drives." },
          { text: "Of all the runners, Sam ran the fastest.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l1-r2",
        options: [
          { text: "I work gooder now than I did last year.", incorrect: true, correction: "I work better now than I did last year.", explanation: "The comparative form of well is better, not gooder." },
          { text: "They studied harder for the final exam.", incorrect: false },
          { text: "Who arrived earliest at the station this morning?", incorrect: false },
          { text: "He answered the questions more clearly than before.", incorrect: false },
          { text: "She answered the most confidently in the whole class.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l1-r3",
        options: [
          { text: "The express train moves faster than the local bus.", incorrect: false },
          { text: "He typed the report more accurately this time.", incorrect: false },
          { text: "My cousin plays the violin very well, even better than his teacher.", incorrect: false },
          { text: "She walked more slower than usual because of the ice.", incorrect: true, correction: "She walked more slowly than usual because of the ice.", explanation: "Adverbs ending in -ly use more + adverb (more slowly), not more + -er." },
          { text: "We arrived later than we planned.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l1-r4",
        options: [
          { text: "The storm hit the northern coast badder than the south.", incorrect: true, correction: "The storm hit the northern coast worse than the south.", explanation: "The comparative form of badly is worse, not badder." },
          { text: "You explained the rule more simply than the textbook.", incorrect: false },
          { text: "The morning ferry left earlier than yesterday.", incorrect: false },
          { text: "He listened more patiently during the second meeting.", incorrect: false },
          { text: "Our team played the best in the second half.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l1-r5",
        options: [
          { text: "She speaks French more fluently than her sister.", incorrect: false },
          { text: "The snow fell harder after midnight.", incorrect: false },
          { text: "He folded the shirts more neatly than I did.", incorrect: false },
          { text: "The dog ran the fastest of all the pets in the park.", incorrect: false },
          { text: "This printer works more faster than the old machine.", incorrect: true, correction: "This printer works faster than the old machine.", explanation: "Fast is a short adverb, so use faster without more." },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l1-r6",
        options: [
          { text: "She checked the figures more carefully the second time.", incorrect: false },
          { text: "He writes neatlier when he uses a sharp pencil.", incorrect: true, correction: "He writes more neatly when he uses a sharp pencil.", explanation: "Adverbs ending in -ly (neatly) form the comparative with more (more neatly)." },
          { text: "The choir sang better today than at Tuesday's rehearsal.", incorrect: false },
          { text: "We walked farther along the beach before turning back.", incorrect: false },
          { text: "They finished the group task the fastest of all.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l1-r7",
        options: [
          { text: "She arrived more earlier than everyone else.", incorrect: true, correction: "She arrived earlier than everyone else.", explanation: "Early changes to earlier; do not add more." },
          { text: "He spoke more quietly once the baby fell asleep.", incorrect: false },
          { text: "My brother cooks better than anyone else in our family.", incorrect: false },
          { text: "The wind blew stronger near the top of the hill.", incorrect: false },
          { text: "They worked the hardest of all the volunteers.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l1-r8",
        options: [
          { text: "The new intern learned the steps more quickly than expected.", incorrect: false },
          { text: "He slept worse last night because of the traffic noise.", incorrect: false },
          { text: "She smiled more warmly when she recognised her friend.", incorrect: false },
          { text: "Please read the safety notice more careful.", incorrect: true, correction: "Please read the safety notice more carefully.", explanation: "Use the adverb carefully to describe the action verb read." },
          { text: "Of the three buses, the express route arrives earliest.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l1-r9",
        options: [
          { text: "He swims faster than anyone else in our class.", incorrect: false },
          { text: "She performed the baddest of all the contestants on Friday.", incorrect: true, correction: "She performed the worst of all the contestants on Friday.", explanation: "The superlative form of badly is the worst, not the baddest." },
          { text: "They greeted us more politely than the staff at the first hotel.", incorrect: false },
          { text: "I can hear the radio more clearly from this chair.", incorrect: false },
          { text: "We stayed later than usual to tidy the studio.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l1-r10",
        options: [
          { text: "The river flowed more smoothly after the bend.", incorrect: false },
          { text: "He packed his bag more neatly than yesterday.", incorrect: false },
          { text: "She ran farther than she had ever run before.", incorrect: false },
          { text: "They did gooder in the second round of the quiz.", incorrect: true, correction: "They did better in the second round of the quiz.", explanation: "The comparative of well is better, never gooder." },
          { text: "Who speaks English the most fluently in your group?", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Compare two actions with than, compare one with a group, and use as ... as.",
    items: [
      {
        id: "adverbs-comparative-superlative-adverbs-l2-r1",
        options: [
          { text: "Kai can run as quickly as his older brother.", incorrect: false },
          { text: "I cannot type as fast as you do.", incorrect: false },
          { text: "She solved the riddle more easily than I expected.", incorrect: false },
          { text: "He speaks the most loudly than I do.", incorrect: true, correction: "He speaks more loudly than I do.", explanation: "Use a comparative (more loudly), not a superlative (the most loudly), to compare two people." },
          { text: "Of all the cyclists, Maya climbed the hill the fastest.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l2-r2",
        options: [
          { text: "The new printer works as quietly as the old model.", incorrect: false },
          { text: "She drives as carefully than her instructor.", incorrect: true, correction: "She drives as carefully as her instructor.", explanation: "Complete an equal comparison with as ... as, not as ... than." },
          { text: "He did not react as calmly as we had hoped.", incorrect: false },
          { text: "Among all the students, Leo wrote the most neatly.", incorrect: false },
          { text: "The second train arrived later than the first one.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l2-r3",
        options: [
          { text: "You played the piano better today than last week.", incorrect: false },
          { text: "The ferry crossed the bay as smoothly as yesterday.", incorrect: false },
          { text: "He ran the most fastest in the school race.", incorrect: true, correction: "He ran the fastest in the school race.", explanation: "Use fastest on its own without most." },
          { text: "She does not speak Spanish as fluently as her cousin.", incorrect: false },
          { text: "They checked every box more thoroughly than before.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l2-r4",
        options: [
          { text: "He arrived as earlier as his colleague this morning.", incorrect: true, correction: "He arrived as early as his colleague this morning.", explanation: "Use the base adverb (early) between as ... as, not the comparative earlier." },
          { text: "Of all the speakers, she explained the chart the most clearly.", incorrect: false },
          { text: "The snow fell more heavily in the mountains than in the valley.", incorrect: false },
          { text: "My sister sings as well as a professional.", incorrect: false },
          { text: "We finished the project sooner than we thought.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l2-r5",
        options: [
          { text: "She answered the phone more politely than yesterday.", incorrect: false },
          { text: "He works as hard as anyone else in the office.", incorrect: false },
          { text: "The express bus travels more faster than the tram.", incorrect: true, correction: "The express bus travels faster than the tram.", explanation: "Use faster without more for the short adverb fast." },
          { text: "Who danced the best at the festival?", incorrect: false },
          { text: "They did not leave as early as they had planned.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l2-r6",
        options: [
          { text: "I can hear you better now that the window is closed.", incorrect: false },
          { text: "She typed as quickly as she could before the bell rang.", incorrect: false },
          { text: "He played the violin more better after practising all week.", incorrect: true, correction: "He played the violin better after practising all week.", explanation: "Better is already comparative; do not put more before it." },
          { text: "Of the four drivers, Ben braked the most gently.", incorrect: false },
          { text: "The wind blew less strongly in the afternoon.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l2-r7",
        options: [
          { text: "The baby slept as peacefully than usual in the new cot.", incorrect: true, correction: "The baby slept as peacefully as usual in the new cot.", explanation: "Use as ... as for an equal comparison, not as ... than." },
          { text: "She translated the article faster than her classmates.", incorrect: false },
          { text: "He behaved worse during the second half of the match.", incorrect: false },
          { text: "Which train leaves the earliest on Sundays?", incorrect: false },
          { text: "We cannot walk as far as we did ten years ago.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l2-r8",
        options: [
          { text: "He packed the glassware more carefully than his brother.", incorrect: false },
          { text: "She does not sing as well as her older sister.", incorrect: false },
          { text: "They handled the situation the most worst of all the teams.", incorrect: true, correction: "They handled the situation the worst of all the teams.", explanation: "Worst is already superlative; do not add most." },
          { text: "The afternoon sun shone more brightly than in the morning.", incorrect: false },
          { text: "I reached the station as fast as I could.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l2-r9",
        options: [
          { text: "The new engine runs more quietly than the old one.", incorrect: false },
          { text: "She listens as attentively as her mentor.", incorrect: false },
          { text: "He completed the test the most quickly than anyone else.", incorrect: true, correction: "He completed the test more quickly than anyone else.", explanation: "Use the comparative more quickly before than, not the superlative the most quickly." },
          { text: "Our neighbours greeted us more warmly after we helped them.", incorrect: false },
          { text: "Of all the birds, the eagle soared the highest.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l2-r10",
        options: [
          { text: "He reads English faster than he writes it.", incorrect: false },
          { text: "She cannot swim as smoothly as her coach.", incorrect: false },
          { text: "They worked more harder this month to meet the deadline.", incorrect: true, correction: "They worked harder this month to meet the deadline.", explanation: "Use harder without more for the short adverb hard." },
          { text: "Who spoke the most persuasively at the debate?", incorrect: false },
          { text: "The parcel arrived sooner than we expected.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use modifiers, less/least, and adverb-vs-adjective comparisons in longer sentences.",
    items: [
      {
        id: "adverbs-comparative-superlative-adverbs-l3-r1",
        options: [
          { text: "The updated software processes large files much faster than the old version.", incorrect: false },
          { text: "Although both speakers were clear, Lena explained the chart far more concisely.", incorrect: false },
          { text: "He drove slightly less carefully on the return trip because he was tired.", incorrect: false },
          { text: "She answered the oral questions very more fluently than last term.", incorrect: true, correction: "She answered the oral questions much more fluently than last term.", explanation: "Do not use very before a comparative adverb; use much, far, or a lot." },
          { text: "Of all the interns, Maya checked the invoices the least thoroughly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l3-r2",
        options: [
          { text: "Because the path was icy, we walked far more cautiously than on the climb up.", incorrect: false },
          { text: "The new ferry sails a little more smoothly in rough water.", incorrect: false },
          { text: "He reacted much more calmer than his colleague when the alarm rang.", incorrect: true, correction: "He reacted much more calmly than his colleague when the alarm rang.", explanation: "Use the adverb calmly to modify the action verb reacted, and do not combine more with -er." },
          { text: "She is not typing nearly as accurately as she did before the break.", incorrect: false },
          { text: "Among the five candidates, Daniel argued his case the most convincingly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l3-r3",
        options: [
          { text: "The afternoon train arrived considerably later than the timetable promised.", incorrect: false },
          { text: "This electric bicycle climbs steep hills far more effortlessly than my old bike.", incorrect: false },
          { text: "Even after extra practice, he still plays the cello less confidently than his sister.", incorrect: false },
          { text: "The courier delivered the parcel very faster after the new route opened.", incorrect: true, correction: "The courier delivered the parcel much faster after the new route opened.", explanation: "Do not modify a comparative adverb with very; use much or far." },
          { text: "She works just as conscientiously when nobody is supervising.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l3-r4",
        options: [
          { text: "He speaks German much more fluent than he did six months ago.", incorrect: true, correction: "He speaks German much more fluently than he did six months ago.", explanation: "Use the adverb fluently to modify the action verb speaks." },
          { text: "Of all the volunteers, Tom arrived the earliest every morning.", incorrect: false },
          { text: "The second draft reads slightly better than the version we reviewed yesterday.", incorrect: false },
          { text: "Although the test was tricky, she finished it far more quickly than expected.", incorrect: false },
          { text: "They handled the complaint the most professionally of all the branch offices.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l3-r5",
        options: [
          { text: "The acoustic panels helped the quartet sound much clearer in the hall.", incorrect: false },
          { text: "She organised the archival folders far more systematically than her predecessor.", incorrect: false },
          { text: "Because he slept badly, he concentrated less effectively during the seminar.", incorrect: false },
          { text: "We travelled a bit more comfortable on the sleeper train than on the coach.", incorrect: true, correction: "We travelled a bit more comfortably on the sleeper train than on the coach.", explanation: "Use the adverb comfortably to describe the verb travelled." },
          { text: "No one in the orchestra played more expressively than the lead cellist.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l3-r6",
        options: [
          { text: "The coastal wind blew much more fiercely after midnight.", incorrect: false },
          { text: "She checks her email far less frequently when she is on holiday.", incorrect: false },
          { text: "They behaved very worse in the second half after losing the lead.", incorrect: true, correction: "They behaved much worse in the second half after losing the lead.", explanation: "Do not use very before the comparative adverb worse; use much or far." },
          { text: "He does not cook nearly as creatively as his younger brother.", incorrect: false },
          { text: "Among all the finalists, she solved the logic puzzle the fastest.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l3-r7",
        options: [
          { text: "The printer runs a lot more quietly since the technician oiled the rollers.", incorrect: false },
          { text: "She read the contract more careful than her partner did.", incorrect: true, correction: "She read the contract more carefully than her partner did.", explanation: "Use the adverb carefully to modify the action verb read." },
          { text: "Even under pressure, the nurse responded far more calmly than anyone expected.", incorrect: false },
          { text: "He reached the mountain pass slightly earlier than the rest of the group.", incorrect: false },
          { text: "The museum's new guide explains the exhibits much more vividly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l3-r8",
        options: [
          { text: "The regional bus runs less regularly on Sundays than on weekdays.", incorrect: false },
          { text: "He negotiates far more skilfully now than when he started.", incorrect: false },
          { text: "The students listened the most attentively during the science demonstration.", incorrect: false },
          { text: "She painted the wooden frame much more neat than before.", incorrect: true, correction: "She painted the wooden frame much more neatly than before.", explanation: "Use the adverb neatly to describe how she painted." },
          { text: "I could not understand the announcement as clearly as I wanted.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l3-r9",
        options: [
          { text: "They adapted to the new schedule far more easily than we had anticipated.", incorrect: false },
          { text: "The old clock keeps time slightly worse in humid weather.", incorrect: false },
          { text: "He drove very more safely once the fog began to thicken.", incorrect: true, correction: "He drove much more safely once the fog began to thicken.", explanation: "Use much or far (not very) before a comparative adverb." },
          { text: "Of all the speakers at the conference, she spoke the most concisely.", incorrect: false },
          { text: "We worked harder this quarter to clear the backlog before June.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l3-r10",
        options: [
          { text: "She plays the piano considerably better when she warms up first.", incorrect: false },
          { text: "The apprentices followed the checklist more strictly than last week.", incorrect: false },
          { text: "He explained the route far clearer than the printed map.", incorrect: true, correction: "He explained the route far more clearly than the printed map.", explanation: "Use the adverbial comparative more clearly to modify explained." },
          { text: "Among the three ferries, the catamaran crosses the bay the fastest.", incorrect: false },
          { text: "They did not respond as promptly as our regular supplier.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle comparative and superlative adverb errors in parallel structures and complex clauses.",
    items: [
      {
        id: "adverbs-comparative-superlative-adverbs-l4-r1",
        options: [
          { text: "The more carefully you read the contract, the more clearly you will spot any hidden fees.", incorrect: false },
          { text: "Among all five finalists, Claire argued her position by far the most persuasively.", incorrect: false },
          { text: "Of the two translators, Daniel worked the fastest to meet the morning deadline.", incorrect: true, correction: "Of the two translators, Daniel worked faster to meet the morning deadline.", explanation: "When comparing exactly two people or actions, use the comparative (faster), not the superlative." },
          { text: "The harder the team practised, the more smoothly their transitions flowed.", incorrect: false },
          { text: "No one else in the orchestra interprets Brahms nearly as sensitively as she does.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l4-r2",
        options: [
          { text: "The earlier we submit the revised figures, the sooner the committee can review them.", incorrect: false },
          { text: "The new filtration system operates easily the most quietly of any unit in its class.", incorrect: false },
          { text: "The faster he spoke during the briefing, the hardest it became for listeners to take notes.", incorrect: true, correction: "The faster he spoke during the briefing, the harder it became for listeners to take notes.", explanation: "Use the comparative harder (not the superlative hardest) in a the ... the ... structure." },
          { text: "Although both violins sounded rich, the restored instrument projected far better.", incorrect: false },
          { text: "She handles unexpected delays much more calmly than anyone else on the desk.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l4-r3",
        options: [
          { text: "The more thoroughly you test the software, the most reliably it will perform.", incorrect: true, correction: "The more thoroughly you test the software, the more reliably it will perform.", explanation: "Use the comparative more reliably, not the superlative most reliably, in a the ... the ... sentence." },
          { text: "Between the two coastal routes, the northern ferry crosses significantly faster.", incorrect: false },
          { text: "He has consistently performed the best of all the analysts in the regional office.", incorrect: false },
          { text: "The longer the drought lasted, the more carefully the villagers rationed water.", incorrect: false },
          { text: "Her closing remarks were delivered far more persuasively than her opening statement.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l4-r4",
        options: [
          { text: "The more patiently you guide beginners, the more confidently they participate.", incorrect: false },
          { text: "She performed much the best of all the soloists at the autumn gala.", incorrect: true, correction: "She performed by far the best of all the soloists at the autumn gala.", explanation: "Do not use much directly before the + superlative; use by far or easily." },
          { text: "Of the four regional branches, the Bristol team responded the most promptly.", incorrect: false },
          { text: "The closer we examined the ledger, the more clearly the pattern emerged.", incorrect: false },
          { text: "He writes nearly as concisely as a veteran newspaper editor.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l4-r5",
        options: [
          { text: "The sooner we depart for the pass, the more safely we can cross before dusk.", incorrect: false },
          { text: "Among the three candidates, Maya answered the technical questions the most accurately.", incorrect: false },
          { text: "The more closely you listen to the recording, the clearest you hear the cello line.", incorrect: true, correction: "The more closely you listen to the recording, the more clearly you hear the cello line.", explanation: "Use the comparative adverb more clearly (not clearest) to modify hear in a the ... the ... structure." },
          { text: "Although both crews worked hard, the night shift finished slightly earlier.", incorrect: false },
          { text: "The updated engine runs incomparably more smoothly than its predecessor.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l4-r6",
        options: [
          { text: "The more systematically you organise your notes, the faster you can revise.", incorrect: false },
          { text: "Of the two proposals, the second plan addresses the budget constraints better.", incorrect: false },
          { text: "The new interns adapted very the most quickly of any group we have trained.", incorrect: true, correction: "The new interns adapted by far the most quickly of any group we have trained.", explanation: "Never use very before the + superlative; use by far or easily." },
          { text: "Rarely has a complex policy been communicated more effectively than in this brochure.", incorrect: false },
          { text: "The farther north we sailed, the more fiercely the wind blew.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l4-r7",
        options: [
          { text: "Of the five teams in the tournament, our squad defended the more solidly.", incorrect: true, correction: "Of the five teams in the tournament, our squad defended the most solidly.", explanation: "When comparing more than two groups (five teams), use the superlative the most solidly." },
          { text: "The more consistently he practised scales, the more effortlessly his fingers moved.", incorrect: false },
          { text: "Between the two editions, the revised dictionary defines idioms much more precisely.", incorrect: false },
          { text: "She spoke no less eloquently than the keynote speaker who preceded her.", incorrect: false },
          { text: "The ferry arrived easily the earliest it had docked all week.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l4-r8",
        options: [
          { text: "The more calmly the moderator handled the debate, the more constructively the panel replied.", incorrect: false },
          { text: "He ran by far the most farthest in the charity relay.", incorrect: true, correction: "He ran by far the farthest in the charity relay.", explanation: "Farthest is already superlative; do not add most before it." },
          { text: "Neither of the two substitutes played as steadily as the injured captain.", incorrect: false },
          { text: "Among all the photographers, Elena captured the morning light the most subtly.", incorrect: false },
          { text: "The tighter the deadline grew, the more efficiently the editors coordinated.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l4-r9",
        options: [
          { text: "The more clearly a manual is illustrated, the more quickly technicians learn the procedure.", incorrect: false },
          { text: "She managed the crisis by far the most decisively of anyone on the board.", incorrect: false },
          { text: "The less frequently you back up your archive, the greatest you risk losing data.", incorrect: true, correction: "The less frequently you back up your archive, the more seriously you risk losing data.", explanation: "Use a comparative adverb (more seriously) in the second clause of a the ... the ... structure." },
          { text: "Compared with the earlier prototype, the new sensor reacts twice as fast.", incorrect: false },
          { text: "Of the two pianists, the younger soloist phrased the slow movement more tenderly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-comparative-superlative-adverbs-l4-r10",
        options: [
          { text: "The more openly colleagues share feedback, the more smoothly projects progress.", incorrect: false },
          { text: "Among all six essays, his argument was structured the most logically.", incorrect: false },
          { text: "Although both ferries are reliable, the morning boat usually docks the earliest.", incorrect: true, correction: "Although both ferries are reliable, the morning boat usually docks earlier.", explanation: "When comparing two things (both ferries), use the comparative earlier, not the superlative." },
          { text: "The new tram accelerates far more smoothly than the ageing buses.", incorrect: false },
          { text: "She delivered the translated speech almost as naturally as the original speaker.", incorrect: false },
        ],
      },
    ],
  },
];
