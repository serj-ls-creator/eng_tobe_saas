import type { MistakeLevel } from "@/data/grammar/types";

export const adverbPositionLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Place frequency, manner, place, and time adverbs in their usual positions.",
    items: [
      {
        id: "adverbs-adverb-position-l1-r1",
        options: [
          { text: "She closed the wooden door quietly.", incorrect: false },
          { text: "We waited outside near the main gate.", incorrect: false },
          { text: "I called my cousin yesterday evening.", incorrect: false },
          { text: "She speaks fluently English at work.", incorrect: true, correction: "She speaks English fluently at work.", explanation: "Do not place a manner adverb between a verb and its object." },
          { text: "They often travel by train in summer.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l1-r2",
        options: [
          { text: "He always is busy on Monday mornings.", incorrect: true, correction: "He is always busy on Monday mornings.", explanation: "Put a frequency adverb after the verb be (is)." },
          { text: "This pocket dictionary is very useful.", incorrect: false },
          { text: "She always checks her work before lunch.", incorrect: false },
          { text: "The children played happily in the garden.", incorrect: false },
          { text: "We arrived at the station early.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l1-r3",
        options: [
          { text: "Please put your backpack here.", incorrect: false },
          { text: "They usually eat dinner at seven.", incorrect: false },
          { text: "I go every day to my English class.", incorrect: true, correction: "I go to my English class every day.", explanation: "Time expressions usually go at the end of a sentence, after the place." },
          { text: "The soup is quite warm right now.", incorrect: false },
          { text: "He answered the question politely.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l1-r4",
        options: [
          { text: "She explained clearly the problem to the class.", incorrect: true, correction: "She explained the problem clearly to the class.", explanation: "Keep the object (the problem) directly after the verb explained." },
          { text: "We stayed at a quiet hotel last week.", incorrect: false },
          { text: "He is never late for rehearsals.", incorrect: false },
          { text: "The train moved slowly through the fog.", incorrect: false },
          { text: "After lunch, we went for a walk.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l1-r5",
        options: [
          { text: "Outside, the children were waiting for the bus.", incorrect: false },
          { text: "She wrote her name neatly on the card.", incorrect: false },
          { text: "They are always polite to visitors.", incorrect: false },
          { text: "I sometimes read a chapter before bed.", incorrect: false },
          { text: "We watched yesterday a film at home.", incorrect: true, correction: "We watched a film at home yesterday.", explanation: "Put the time adverb yesterday at the end, after the object and place." },
        ],
      },
      {
        id: "adverbs-adverb-position-l1-r6",
        options: [
          { text: "The museum is extremely crowded on Sundays.", incorrect: false },
          { text: "He drinks never coffee in the evening.", incorrect: true, correction: "He never drinks coffee in the evening.", explanation: "Put never before the main verb drinks." },
          { text: "She placed the glass vase gently on the shelf.", incorrect: false },
          { text: "We met at the library yesterday.", incorrect: false },
          { text: "He speaks French remarkably well.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l1-r7",
        options: [
          { text: "He packed quickly his suitcase before leaving.", incorrect: true, correction: "He packed his suitcase quickly before leaving.", explanation: "Put quickly after the object (his suitcase), not between packed and the object." },
          { text: "The library is usually quiet in the morning.", incorrect: false },
          { text: "Tomorrow, the bakery opens at six.", incorrect: false },
          { text: "She carried the baby upstairs carefully.", incorrect: false },
          { text: "They often walk along the river.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l1-r8",
        options: [
          { text: "I only wanted a cup of hot tea.", incorrect: false },
          { text: "Only Mia knew the answer to that riddle.", incorrect: false },
          { text: "He read the instructions carefully.", incorrect: false },
          { text: "The weather often is cold in January.", incorrect: true, correction: "The weather is often cold in January.", explanation: "Put often after the verb is." },
          { text: "We will stay in York next weekend.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l1-r9",
        options: [
          { text: "She opened the envelope slowly.", incorrect: false },
          { text: "They go on Sundays to the coastal market.", incorrect: true, correction: "They go to the coastal market on Sundays.", explanation: "Put the place phrase before the time expression at the end of a sentence." },
          { text: "He is rarely tired after a short walk.", incorrect: false },
          { text: "I usually take the tram to work.", incorrect: false },
          { text: "The water is warm enough for swimming.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l1-r10",
        options: [
          { text: "We finished the group project easily.", incorrect: false },
          { text: "She is always cheerful in the morning.", incorrect: false },
          { text: "He left outside his muddy boots.", incorrect: true, correction: "He left his muddy boots outside.", explanation: "Put the place adverb outside after the object (his muddy boots)." },
          { text: "They visited the museum last month.", incorrect: false },
          { text: "You speak English very clearly.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Place mid-position adverbs after the first auxiliary verb and keep verb-object pairs together.",
    items: [
      {
        id: "adverbs-adverb-position-l2-r1",
        options: [
          { text: "We have never been to that island before.", incorrect: false },
          { text: "He does not usually eat breakfast before eight.", incorrect: false },
          { text: "I can easily help you move those boxes.", incorrect: false },
          { text: "She has finished already the grammar exercise.", incorrect: true, correction: "She has already finished the grammar exercise.", explanation: "Put already after the first auxiliary (has) and before the main verb (finished)." },
          { text: "Yesterday, we walked through the botanical garden.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l2-r2",
        options: [
          { text: "They have just arrived at the central station.", incorrect: false },
          { text: "I easily can remember my first teacher's name.", incorrect: true, correction: "I can easily remember my first teacher's name.", explanation: "Put mid-position adverbs like easily after the modal verb can." },
          { text: "She is also learning how to play the cello.", incorrect: false },
          { text: "He does not often take taxis in town.", incorrect: false },
          { text: "We have enough chairs for every guest.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l2-r3",
        options: [
          { text: "You should always lock the studio door at night.", incorrect: false },
          { text: "He has already booked two seats on the ferry.", incorrect: false },
          { text: "We never have seen such thick fog in July.", incorrect: true, correction: "We have never seen such thick fog in July.", explanation: "Place never after the auxiliary verb have." },
          { text: "She is still waiting for the courier outside.", incorrect: false },
          { text: "Carefully, he lifted the lid off the wooden box.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l2-r4",
        options: [
          { text: "He does usually not drink coffee after dinner.", incorrect: true, correction: "He does not usually drink coffee after dinner.", explanation: "In a negative sentence, put usually after not: does not usually." },
          { text: "They have also invited our neighbours to the picnic.", incorrect: false },
          { text: "I will definitely call you as soon as I land.", incorrect: false },
          { text: "She can barely hear the radio over the rain.", incorrect: false },
          { text: "Have you finished your essay yet?", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l2-r5",
        options: [
          { text: "The museum will soon open its new wing.", incorrect: false },
          { text: "We are still looking for a quiet apartment.", incorrect: false },
          { text: "He has completely forgotten where he left his keys.", incorrect: false },
          { text: "I have not yet received the signed contract.", incorrect: false },
          { text: "She folded neatly the clean towels into the basket.", incorrect: true, correction: "She folded the clean towels neatly into the basket.", explanation: "Do not put a manner adverb between folded and its object (the clean towels)." },
        ],
      },
      {
        id: "adverbs-adverb-position-l2-r6",
        options: [
          { text: "They will probably arrive before six o'clock.", incorrect: false },
          { text: "He already has read the first three chapters.", incorrect: true, correction: "He has already read the first three chapters.", explanation: "Put already after the auxiliary verb has." },
          { text: "I do not always agree with the reviewer's opinion.", incorrect: false },
          { text: "She can usually find a parking space behind the hall.", incorrect: false },
          { text: "After dinner, we sat on the balcony for an hour.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l2-r7",
        options: [
          { text: "We almost missed the morning train to York.", incorrect: false },
          { text: "They have been here since Tuesday afternoon.", incorrect: false },
          { text: "You must check always the safety lock before starting.", incorrect: true, correction: "You must always check the safety lock before starting.", explanation: "Put always after the modal verb must, before the main verb check." },
          { text: "She still keeps her old diary in the desk drawer.", incorrect: false },
          { text: "He answered every question on the form honestly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l2-r8",
        options: [
          { text: "Have you ever visited the maritime museum?", incorrect: false },
          { text: "I really enjoyed the acoustic concert last night.", incorrect: false },
          { text: "He is not usually grumpy before breakfast.", incorrect: false },
          { text: "She plays remarkably well the violin for her age.", incorrect: true, correction: "She plays the violin remarkably well for her age.", explanation: "Put remarkably well after the object (the violin), not between plays and the object." },
          { text: "Next Friday, our team will meet in room three.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l2-r9",
        options: [
          { text: "They have nearly finished painting the hallway.", incorrect: false },
          { text: "We also must buy fresh fruit for the picnic.", incorrect: true, correction: "We must also buy fresh fruit for the picnic.", explanation: "Put also after the modal verb must." },
          { text: "She rarely misses a rehearsal on Wednesdays.", incorrect: false },
          { text: "He put the heavy suitcase down beside the door.", incorrect: false },
          { text: "Are you still working on the final report?", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l2-r10",
        options: [
          { text: "I have just spoken to the manager about the delay.", incorrect: false },
          { text: "She can easily translate that short email for you.", incorrect: false },
          { text: "They did not even notice the typo on the poster.", incorrect: false },
          { text: "He has been never late for a morning flight.", incorrect: true, correction: "He has never been late for a morning flight.", explanation: "Put never after the first auxiliary verb (has), before been." },
          { text: "Outside, the wind was blowing through the pine trees.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use manner + place + time order, focusing adverbs, and adverb position in negative sentences.",
    items: [
      {
        id: "adverbs-adverb-position-l3-r1",
        options: [
          { text: "She walked quietly into the reading room this morning.", incorrect: false },
          { text: "Fortunately, the missing suitcase turned up before our flight.", incorrect: false },
          { text: "He probably won't arrive until after seven o'clock.", incorrect: false },
          { text: "They even didn't tell us that the meeting had moved.", incorrect: true, correction: "They didn't even tell us that the meeting had moved.", explanation: "Place even after didn't, directly before the verb tell." },
          { text: "Only two students knew the answer to the bonus question.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l3-r2",
        options: [
          { text: "We arrived safely at the mountain cabin before sunset.", incorrect: false },
          { text: "She won't probably join us for dinner tonight.", incorrect: true, correction: "She probably won't join us for dinner tonight.", explanation: "Put certainty adverbs like probably before a negative auxiliary (probably won't)." },
          { text: "He has clearly been working hard on the exhibition.", incorrect: false },
          { text: "Although she was tired, she answered every email promptly.", incorrect: false },
          { text: "I didn't even have time to finish my coffee.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l3-r3",
        options: [
          { text: "The choir sang beautifully in the old chapel last night.", incorrect: false },
          { text: "He definitely hasn't seen the updated timetable yet.", incorrect: false },
          { text: "She drove yesterday carefully along the coastal road.", incorrect: true, correction: "She drove carefully along the coastal road yesterday.", explanation: "Follow the usual order: manner (carefully) + place (along the coastal road) + time (yesterday)." },
          { text: "Actually, the gallery stays open until eight on Thursdays.", incorrect: false },
          { text: "We have almost always relied on local suppliers.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l3-r4",
        options: [
          { text: "He also didn't bring his umbrella to the station.", incorrect: true, correction: "He didn't bring his umbrella to the station either.", explanation: "Do not put also before didn't in a negative sentence; use either at the end." },
          { text: "They probably haven't heard the announcement yet.", incorrect: false },
          { text: "Clearly, the instructions need a simpler example.", incorrect: false },
          { text: "She placed the framed photograph carefully on the mantelpiece.", incorrect: false },
          { text: "The ferry crosses the bay smoothly every morning.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l3-r5",
        options: [
          { text: "We can definitely finish the layout before Friday.", incorrect: false },
          { text: "She has always been very supportive of new colleagues.", incorrect: false },
          { text: "The courier delivered the parcel promptly to our office at nine.", incorrect: false },
          { text: "They haven't definitely decided whether to move in autumn.", incorrect: true, correction: "They definitely haven't decided whether to move in autumn.", explanation: "Put definitely before the negative auxiliary haven't." },
          { text: "Even in winter, the botanical garden looks remarkably green.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l3-r6",
        options: [
          { text: "Surprisingly, the regional train arrived five minutes early.", incorrect: false },
          { text: "He spoke calmly to the worried passengers on platform four.", incorrect: false },
          { text: "She even couldn't remember her own locker number.", incorrect: true, correction: "She couldn't even remember her own locker number.", explanation: "Put even after couldn't, before remember." },
          { text: "We still haven't received the invoice from the printer.", incorrect: false },
          { text: "Naturally, everyone wanted to see the restored painting.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l3-r7",
        options: [
          { text: "The students sat in the lecture hall quietly all afternoon.", incorrect: false },
          { text: "I probably won't have time to visit the market today.", incorrect: false },
          { text: "He returned last week safely from his trip to Lisbon.", incorrect: true, correction: "He returned safely from his trip to Lisbon last week.", explanation: "Put manner (safely) and place (from his trip to Lisbon) before time (last week)." },
          { text: "She only needed one more signature to complete the form.", incorrect: false },
          { text: "Fortunately, nobody was hurt during the sudden hailstorm.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l3-r8",
        options: [
          { text: "The technician has already been checking the wiring upstairs.", incorrect: false },
          { text: "She certainly isn't going to miss the opening concert.", incorrect: false },
          { text: "They didn't probably realise how steep the ridge was.", incorrect: true, correction: "They probably didn't realise how steep the ridge was.", explanation: "Put probably before the negative auxiliary didn't." },
          { text: "Clearly, we need to book the ferry tickets in advance.", incorrect: false },
          { text: "He walked quickly across the courtyard before the rain started.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l3-r9",
        options: [
          { text: "Only three applicants passed the advanced listening test.", incorrect: false },
          { text: "We stayed at a small inn beside the lake last summer.", incorrect: false },
          { text: "She hasn't probably read the revised guidelines yet.", incorrect: true, correction: "She probably hasn't read the revised guidelines yet.", explanation: "Place probably before the negative auxiliary hasn't." },
          { text: "Interestingly, the oldest bridge in town is still the strongest.", incorrect: false },
          { text: "He carefully checked every figure before sending the report.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l3-r10",
        options: [
          { text: "The children played happily in the park until six o'clock.", incorrect: false },
          { text: "He hasn't even opened the envelope on his desk.", incorrect: false },
          { text: "We definitely won't leave without saying goodbye.", incorrect: false },
          { text: "She packed this morning neatly her laptop into the sleeve.", incorrect: true, correction: "She packed her laptop neatly into the sleeve this morning.", explanation: "Keep the object after packed, followed by manner, place, and time." },
          { text: "Thankfully, the fog lifted just before the ferry departed.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle adverb-position errors with multi-auxiliary verbs, negative inversion, and complex clauses.",
    items: [
      {
        id: "adverbs-adverb-position-l4-r1",
        options: [
          { text: "The archival data has already been verified by two independent editors.", incorrect: false },
          { text: "Only after the meeting ended did we notice the missing signature.", incorrect: false },
          { text: "It would have been probably approved if the budget had arrived earlier.", incorrect: true, correction: "It would probably have been approved if the budget had arrived earlier.", explanation: "With multiple auxiliaries (would have been), put mid-position adverbs like probably after the first auxiliary (would)." },
          { text: "Not only did he arrive on time, but he also brought spare handouts.", incorrect: false },
          { text: "Seldom have the coastal ferries been suspended for three days.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l4-r2",
        options: [
          { text: "Hardly had we left the harbour when a thick sea mist rolled in.", incorrect: false },
          { text: "The committee will certainly have reviewed the proposal by Friday.", incorrect: false },
          { text: "Not only she forgot her passport, she also left her boarding pass at home.", incorrect: true, correction: "Not only did she forget her passport, she also left her boarding pass at home.", explanation: "When Not only begins a clause, invert the auxiliary and subject: Not only did she forget." },
          { text: "She would never have agreed to the terms without legal advice.", incorrect: false },
          { text: "Under no circumstances should this door be propped open.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l4-r3",
        options: [
          { text: "Only when the fog cleared we could see the lighthouse on the cape.", incorrect: true, correction: "Only when the fog cleared could we see the lighthouse on the cape.", explanation: "After an initial Only when... clause, invert the main clause modal and subject: could we see." },
          { text: "The manuscript might easily have been lost during the studio move.", incorrect: false },
          { text: "Never before had the town hall been filled so early in the evening.", incorrect: false },
          { text: "He has consistently been praised for his calm handling of audits.", incorrect: false },
          { text: "Little did they know that the bridge had already reopened.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l4-r4",
        options: [
          { text: "The new regulations will undoubtedly have been explained before Monday.", incorrect: false },
          { text: "No sooner had the train pulled out than it began to snow.", incorrect: false },
          { text: "The package has been already delivered to the reception desk.", incorrect: true, correction: "The package has already been delivered to the reception desk.", explanation: "Put already after the first auxiliary (has), before been." },
          { text: "Rarely does an exhibition attract so many visitors on a weekday.", incorrect: false },
          { text: "She placed the delicate glass slide gently under the microscope.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l4-r5",
        options: [
          { text: "The contract could hardly have been drafted more clearly.", incorrect: false },
          { text: "Only in exceptional cases will the library extend borrowing limits.", incorrect: false },
          { text: "Hardly we had unpacked our instruments when the power failed.", incorrect: true, correction: "Hardly had we unpacked our instruments when the power failed.", explanation: "Invert the auxiliary had and subject we after initial Hardly: Hardly had we unpacked." },
          { text: "They would probably not have noticed the crack without a bright lamp.", incorrect: false },
          { text: "Not once did the speaker lose track of her argument.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l4-r6",
        options: [
          { text: "She has always been regarded as the most reliable editor on staff.", incorrect: false },
          { text: "The safety guidelines must strictly be followed in every workshop.", incorrect: false },
          { text: "No sooner we had reached the ridge than the wind picked up.", incorrect: true, correction: "No sooner had we reached the ridge than the wind picked up.", explanation: "After initial No sooner, invert had and we: No sooner had we reached." },
          { text: "He will almost certainly have finished the translation before noon.", incorrect: false },
          { text: "Seldom have I read a technical manual with such clear diagrams.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l4-r7",
        options: [
          { text: "Only after checking every invoice did the auditor sign the summary.", incorrect: false },
          { text: "The bridge would have been never completed on time without extra crews.", incorrect: true, correction: "The bridge would never have been completed on time without extra crews.", explanation: "Place never after the first auxiliary verb (would), before have been." },
          { text: "Not only did the choir perform flawlessly, they also sang an encore.", incorrect: false },
          { text: "Scarcely had the curtain fallen when the audience rose to applaud.", incorrect: false },
          { text: "She has repeatedly been invited to chair the annual symposium.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l4-r8",
        options: [
          { text: "The spare parts should have been ordered already two weeks ago.", incorrect: false },
          { text: "Little he realised how much work the restoration would require.", incorrect: true, correction: "Little did he realise how much work the restoration would require.", explanation: "After initial Little (meaning not at all), invert with did: Little did he realise." },
          { text: "They might never have discovered the leak without the pressure test.", incorrect: false },
          { text: "Only by working together could the volunteers clear the trail before dusk.", incorrect: false },
          { text: "The old theatre has recently been fitted with modern acoustic panels.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l4-r9",
        options: [
          { text: "The survey results have been widely cited in regional planning reports.", incorrect: false },
          { text: "Not until the storm passed were the ferries allowed to depart.", incorrect: false },
          { text: "They could have easily prevented the delay by checking the schedule.", incorrect: false },
          { text: "Under no circumstances you should leave the lab equipment unattended.", incorrect: true, correction: "Under no circumstances should you leave the lab equipment unattended.", explanation: "After initial Under no circumstances, invert the modal should and subject you." },
          { text: "He will probably have left the studio by the time we arrive.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverb-position-l4-r10",
        options: [
          { text: "Seldom had the committee faced such a complex legal question.", incorrect: false },
          { text: "The documents must have been carefully filed in the wrong cabinet.", incorrect: false },
          { text: "Not until we opened the crate we saw that the frame was cracked.", incorrect: true, correction: "Not until we opened the crate did we see that the frame was cracked.", explanation: "After an initial Not until... clause, invert the main clause: did we see." },
          { text: "She has almost always managed to keep meetings within thirty minutes.", incorrect: false },
          { text: "Rarely has a debut novel received such unanimous praise.", incorrect: false },
        ],
      },
    ],
  },
];
