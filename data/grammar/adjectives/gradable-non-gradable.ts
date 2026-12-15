import type { MistakeLevel } from "@/data/grammar/types";

export const gradableNonGradableLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use very with gradable adjectives and absolutely or completely with extreme or complete adjectives.",
    items: [
      {
        id: "adjectives-gradable-non-gradable-l1-r1",
        options: [
          { text: "The room is very cold this morning.", incorrect: false },
          { text: "The concert was absolutely fantastic.", incorrect: false },
          { text: "The glass is completely empty.", incorrect: false },
          { text: "The answer is very correct.", incorrect: true, correction: "The answer is absolutely correct.", explanation: "Correct describes a complete state, so use absolutely instead of very." },
          { text: "My new shoes are very comfortable.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l1-r2",
        options: [
          { text: "I am completely hungry after the long walk.", incorrect: true, correction: "I am very hungry after the long walk.", explanation: "Hungry is gradable, so use very instead of completely." },
          { text: "The tea is very hot right now.", incorrect: false },
          { text: "The kitchen floor is completely clean.", incorrect: false },
          { text: "Our holiday by the lake was absolutely wonderful.", incorrect: false },
          { text: "That blue suitcase is very heavy.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l1-r3",
        options: [
          { text: "The garden is very quiet in the evening.", incorrect: false },
          { text: "The battery in my phone is completely dead.", incorrect: false },
          { text: "The soup is very boiling, so wait a minute.", incorrect: true, correction: "The soup is absolutely boiling, so wait a minute.", explanation: "Boiling is an extreme adjective, so do not use very with it." },
          { text: "This English exercise is very easy.", incorrect: false },
          { text: "The chocolate cake was absolutely delicious.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l1-r4",
        options: [
          { text: "The weather is absolutely cold today.", incorrect: true, correction: "The weather is very cold today.", explanation: "Cold is a gradable adjective, so very is the natural choice." },
          { text: "The museum was completely full of visitors.", incorrect: false },
          { text: "Their new house is absolutely enormous.", incorrect: false },
          { text: "My little brother is very tired after football.", incorrect: false },
          { text: "The view from the hill was very nice.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l1-r5",
        options: [
          { text: "The water in the pool is very warm.", incorrect: false },
          { text: "The children were completely exhausted after the trip.", incorrect: false },
          { text: "This street is very busy on Saturday mornings.", incorrect: false },
          { text: "Her spelling on the test was completely wrong.", incorrect: false },
          { text: "The pizza from that bakery is very fantastic.", incorrect: true, correction: "The pizza from that bakery is absolutely fantastic.", explanation: "Fantastic is an extreme adjective, so use absolutely rather than very." },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l1-r6",
        options: [
          { text: "The library is very calm before noon.", incorrect: false },
          { text: "The bottle is very empty, so we need more milk.", incorrect: true, correction: "The bottle is completely empty, so we need more milk.", explanation: "Empty describes a complete state, so use completely instead of very." },
          { text: "I am very excited about our summer holiday.", incorrect: false },
          { text: "That mountain village is absolutely tiny.", incorrect: false },
          { text: "The morning train was very fast.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l1-r7",
        options: [
          { text: "The box is completely tall for the shelf.", incorrect: true, correction: "The box is very tall for the shelf.", explanation: "Tall is a gradable adjective, so use very instead of completely." },
          { text: "We were absolutely amazed by the magic show.", incorrect: false },
          { text: "The coffee shop is very close to the station.", incorrect: false },
          { text: "My desk is completely tidy after cleaning it.", incorrect: false },
          { text: "The winter wind feels very strong tonight.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l1-r8",
        options: [
          { text: "The instructions on the form are very clear.", incorrect: false },
          { text: "The lake is absolutely freezing in January.", incorrect: false },
          { text: "His old laptop is very slow today.", incorrect: false },
          { text: "The road was very terrible after the heavy rain.", incorrect: true, correction: "The road was absolutely terrible after the heavy rain.", explanation: "Terrible is an extreme adjective, so use absolutely instead of very." },
          { text: "The living room is completely dark with the curtains closed.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l1-r9",
        options: [
          { text: "This woollen coat is very warm in winter.", incorrect: false },
          { text: "The students were absolutely delighted with their prizes.", incorrect: false },
          { text: "My backpack is completely light today.", incorrect: true, correction: "My backpack is very light today.", explanation: "Light is gradable, so use very instead of completely." },
          { text: "The new cinema is very modern.", incorrect: false },
          { text: "The old bridge is completely safe for cyclists.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l1-r10",
        options: [
          { text: "The apple pie smells very good.", incorrect: false },
          { text: "After ten hours without food, we were absolutely starving.", incorrect: false },
          { text: "The city centre is very noisy at lunchtime.", incorrect: false },
          { text: "The hallway is completely silent after midnight.", incorrect: false },
          { text: "That diamond ring is very priceless.", incorrect: true, correction: "That diamond ring is absolutely priceless.", explanation: "Priceless is an extreme adjective, so use absolutely rather than very." },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Choose natural intensifiers such as a bit, quite, extremely, and totally.",
    items: [
      {
        id: "adjectives-gradable-non-gradable-l2-r1",
        options: [
          { text: "The tea is a bit hot, so let it cool for a minute.", incorrect: false },
          { text: "That grammar quiz was quite difficult for new students.", incorrect: false },
          { text: "It is extremely important to lock the front door at night.", incorrect: false },
          { text: "Finishing this report in ten minutes is a bit impossible.", incorrect: true, correction: "Finishing this report in ten minutes is totally impossible.", explanation: "Impossible is non-gradable, so use totally or completely, not a bit." },
          { text: "The staff at the hotel were totally helpful.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l2-r2",
        options: [
          { text: "The two jackets look totally identical in this light.", incorrect: false },
          { text: "The museum was fairly crowded on Saturday afternoon.", incorrect: false },
          { text: "We felt extremely freezing while waiting for the ferry.", incorrect: true, correction: "We felt absolutely freezing while waiting for the ferry.", explanation: "Freezing is an extreme adjective; use absolutely instead of extremely." },
          { text: "This leather armchair is quite comfortable.", incorrect: false },
          { text: "The hikers were completely exhausted when they reached camp.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l2-r3",
        options: [
          { text: "The coastal path is a little steep near the lighthouse.", incorrect: false },
          { text: "Her explanation of the map was extremely clear.", incorrect: false },
          { text: "The cake was completely ruined after the power cut.", incorrect: false },
          { text: "The train tickets were completely expensive this weekend.", incorrect: true, correction: "The train tickets were extremely expensive this weekend.", explanation: "Expensive is gradable, so use extremely or very instead of completely." },
          { text: "The audience was absolutely thrilled by the violin solo.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l2-r4",
        options: [
          { text: "The two signatures on the form are very identical.", incorrect: true, correction: "The two signatures on the form are completely identical.", explanation: "Identical describes a complete match, so use completely instead of very." },
          { text: "The morning air felt a bit chilly by the river.", incorrect: false },
          { text: "This pocket dictionary is fairly useful for travellers.", incorrect: false },
          { text: "The old theatre was totally silent before the curtain rose.", incorrect: false },
          { text: "Our neighbours are extremely friendly to everyone on the street.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l2-r5",
        options: [
          { text: "The new timetable is a bit confusing at first.", incorrect: false },
          { text: "Water is absolutely essential for every living plant.", incorrect: false },
          { text: "The soup was fairly warm when it arrived at our table.", incorrect: false },
          { text: "The comedy show was a little hilarious from start to finish.", incorrect: true, correction: "The comedy show was absolutely hilarious from start to finish.", explanation: "Hilarious is an extreme adjective, so use absolutely instead of a little." },
          { text: "The mountain road is extremely narrow in several places.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l2-r6",
        options: [
          { text: "The library was quite peaceful during the lunch hour.", incorrect: false },
          { text: "She was totally amazed by the size of the waterfall.", incorrect: false },
          { text: "The instructions for the printer are fairly exhausted.", incorrect: true, correction: "The instructions for the printer are fairly complicated.", explanation: "Fairly goes with gradable adjectives; also, exhausted describes a person's extreme tiredness, not instructions." },
          { text: "My cousin is extremely careful when driving in heavy rain.", incorrect: false },
          { text: "The street was completely empty at five in the morning.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l2-r7",
        options: [
          { text: "The hotel room was a bit small for three suitcases.", incorrect: false },
          { text: "The documentary about deep-sea life was utterly fascinating.", incorrect: false },
          { text: "His excuse for missing the meeting sounded completely absurd.", incorrect: false },
          { text: "The afternoon lecture was totally long for a Friday.", incorrect: true, correction: "The afternoon lecture was extremely long for a Friday.", explanation: "Long is a gradable adjective, so use extremely or very instead of totally." },
          { text: "The green apples are quite sour compared with the red ones.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l2-r8",
        options: [
          { text: "The kitchen was extremely messy after the cooking class.", incorrect: false },
          { text: "Their decision to cancel the flight was completely understandable.", incorrect: false },
          { text: "The dessert tasted a bit delicious with fresh berries.", incorrect: true, correction: "The dessert tasted absolutely delicious with fresh berries.", explanation: "Delicious is an extreme adjective, so do not modify it with a bit." },
          { text: "This woollen scarf is fairly soft around the neck.", incorrect: false },
          { text: "The old roof is totally waterproof after the repairs.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l2-r9",
        options: [
          { text: "The bus was a little late because of roadworks.", incorrect: false },
          { text: "She looked completely terrified when the thunder crashed.", incorrect: false },
          { text: "The restaurant near the harbour is quite popular with locals.", incorrect: false },
          { text: "The painting in the main hall is very priceless.", incorrect: true, correction: "The painting in the main hall is absolutely priceless.", explanation: "Priceless is non-gradable, so use absolutely instead of very." },
          { text: "It is extremely rare to see snow here in April.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l2-r10",
        options: [
          { text: "The instructions were fairly simple once we read the example.", incorrect: false },
          { text: "The desert sun felt absolutely scorching at midday.", incorrect: false },
          { text: "My suitcase is a bit heavy because of all the books.", incorrect: false },
          { text: "The final exam was completely difficult for most of the class.", incorrect: true, correction: "The final exam was extremely difficult for most of the class.", explanation: "Difficult is a gradable adjective, so use extremely instead of completely." },
          { text: "He felt totally relieved when the lost key turned up.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Check gradable and non-gradable adjectives in longer sentences and comparisons.",
    items: [
      {
        id: "adjectives-gradable-non-gradable-l3-r1",
        options: [
          { text: "Although the first task was quite easy, the second section was extremely challenging.", incorrect: false },
          { text: "Because the museum had just opened, the main gallery was completely empty.", incorrect: false },
          { text: "The two drafts look more identical than the editor expected.", incorrect: true, correction: "The two drafts look completely identical.", explanation: "Identical is a non-gradable adjective and does not take a comparative form like more identical." },
          { text: "Even though the walk was tiring, the view from the ridge was absolutely breathtaking.", incorrect: false },
          { text: "When the storm ended, the air felt noticeably cooler than before.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l3-r2",
        options: [
          { text: "Since the train was a little delayed, we had time for a quick coffee.", incorrect: false },
          { text: "The hikers were totally exhausted by the time they reached the mountain hut.", incorrect: false },
          { text: "That ancient vase is the most unique object in the entire collection.", incorrect: true, correction: "That ancient vase is a truly unique object in the entire collection.", explanation: "Unique means one of a kind, so it is normally non-gradable and not used with the most." },
          { text: "Although the instructions were fairly brief, everyone followed them without trouble.", incorrect: false },
          { text: "The new bridge is far stronger than the wooden crossing it replaced.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l3-r3",
        options: [
          { text: "We found the lakeside cabin very peaceful, even though the road was busy.", incorrect: false },
          { text: "Without a compass, crossing the dense forest in fog is totally impossible.", incorrect: false },
          { text: "Her latest essay was slightly better organised than her earlier draft.", incorrect: false },
          { text: "After walking in the rain for hours, our coats were very soaked.", incorrect: true, correction: "After walking in the rain for hours, our coats were completely soaked.", explanation: "Soaked is an extreme adjective, so use completely or totally instead of very." },
          { text: "The committee agreed that clear communication is absolutely essential for the project.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l3-r4",
        options: [
          { text: "Because the café was extremely noisy, we moved to a quieter table outside.", incorrect: false },
          { text: "The old clock tower looks much more freezing in January than in autumn.", incorrect: true, correction: "The old clock tower looks much colder in January than in autumn.", explanation: "Freezing is an extreme adjective and is not used in comparative forms like more freezing; use colder." },
          { text: "Once the lights dimmed, the concert hall became completely silent.", incorrect: false },
          { text: "The guide's explanation was fairly detailed, so nobody felt confused.", incorrect: false },
          { text: "They were absolutely delighted when their neighbours surprised them with flowers.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l3-r5",
        options: [
          { text: "Although the soup was a bit salty, the main course was absolutely delicious.", incorrect: false },
          { text: "Finding a parking space near the stadium is more impossible on match days.", incorrect: true, correction: "Finding a parking space near the stadium is completely impossible on match days.", explanation: "Impossible is non-gradable and does not take more." },
          { text: "The northern coast is considerably windier than the sheltered bay.", incorrect: false },
          { text: "Her handwriting was extremely neat despite how quickly she wrote the note.", incorrect: false },
          { text: "The volunteers were totally amazed by how many boxes arrived before noon.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l3-r6",
        options: [
          { text: "Since the battery was completely dead, the camera would not turn on.", incorrect: false },
          { text: "The afternoon seminar was quite informative, though the room felt a little warm.", incorrect: false },
          { text: "This year's winter has been very brutal for gardeners across the valley.", incorrect: true, correction: "This year's winter has been absolutely brutal for gardeners across the valley.", explanation: "Brutal is an extreme adjective, so use absolutely instead of very." },
          { text: "The second route is slightly longer, yet it is far less stressful.", incorrect: false },
          { text: "Even after three attempts, the puzzle remained utterly baffling to the group.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l3-r7",
        options: [
          { text: "Because the fabric was extremely delicate, we washed it by hand.", incorrect: false },
          { text: "The children were completely thrilled to see snow outside their window.", incorrect: false },
          { text: "His performance in the final round was more perfect than in the rehearsal.", incorrect: true, correction: "His performance in the final round was better than in the rehearsal.", explanation: "Perfect describes an absolute state, so do not use a comparative form like more perfect." },
          { text: "Although the hotel is fairly modest, its staff are remarkably attentive.", incorrect: false },
          { text: "The river looked much calmer once the morning wind died down.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l3-r8",
        options: [
          { text: "The report was quite thorough, even though two charts needed minor edits.", incorrect: false },
          { text: "After missing breakfast and lunch, the hikers were completely starving.", incorrect: false },
          { text: "The new museum wing is extremely spacious compared with the old gallery.", incorrect: false },
          { text: "Without enough sleep, even simple tasks can feel very unbearable.", incorrect: true, correction: "Without enough sleep, even simple tasks can feel absolutely unbearable.", explanation: "Unbearable is an extreme adjective, so use absolutely instead of very." },
          { text: "The street market was a bit crowded, so we left before midday.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l3-r9",
        options: [
          { text: "Although the climb was fairly steep, the trail surface remained dry.", incorrect: false },
          { text: "The audience was totally captivated by the pianist's final piece.", incorrect: false },
          { text: "That wooden sculpture is completely valuable to the local community.", incorrect: true, correction: "That wooden sculpture is extremely valuable to the local community.", explanation: "Valuable is gradable, so use extremely or very rather than completely." },
          { text: "When the rain stopped, the sky turned brighter above the harbour.", incorrect: false },
          { text: "It is completely normal to feel nervous before speaking in front of a crowd.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l3-r10",
        options: [
          { text: "The updated software is noticeably faster than the version we used last year.", incorrect: false },
          { text: "Because the directions were utterly confusing, we asked a shopkeeper for help.", incorrect: false },
          { text: "The coastal path was a bit muddy after two days of steady rain.", incorrect: false },
          { text: "The final chapter of the novel was absolutely predictable from the start.", incorrect: false },
          { text: "The old theatre looked very magnificent after the gold paint was restored.", incorrect: true, correction: "The old theatre looked absolutely magnificent after the gold paint was restored.", explanation: "Magnificent is an extreme adjective, so use absolutely instead of very." },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle intensifier and comparative errors with gradable and non-gradable adjectives.",
    items: [
      {
        id: "adjectives-gradable-non-gradable-l4-r1",
        options: [
          { text: "Although the proposal was fairly ambitious, the board remained extremely cautious.", incorrect: false },
          { text: "The committee's decision was completely unanimous after the final presentation.", incorrect: false },
          { text: "The residents were slightly devastated when the historic cinema closed its doors.", incorrect: true, correction: "The residents were completely devastated when the historic cinema closed its doors.", explanation: "Devastated is an extreme adjective, so do not modify it with slightly; use completely or utterly." },
          { text: "Once the glare was reduced, the monitor became considerably easier to read.", incorrect: false },
          { text: "For anyone travelling alone, a reliable offline map is absolutely essential.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l4-r2",
        options: [
          { text: "Despite the tight schedule, the editors delivered a remarkably thorough review.", incorrect: false },
          { text: "The handwritten manuscript is totally irreplaceable, so it stays in a climate-controlled vault.", incorrect: false },
          { text: "Among the three options, the solar backup is far more essential for remote clinics.", incorrect: true, correction: "Among the three options, the solar backup is absolutely essential for remote clinics.", explanation: "Essential is non-gradable and is not normally used in comparative forms like more essential." },
          { text: "While the early figures looked promising, the revised forecast was somewhat disappointing.", incorrect: false },
          { text: "After ten hours of negotiations, both teams looked utterly exhausted.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l4-r3",
        options: [
          { text: "The vote to preserve the wetland park was very unanimous across all districts.", incorrect: true, correction: "The vote to preserve the wetland park was completely unanimous across all districts.", explanation: "Unanimous describes a complete state (100% agreement), so use completely instead of very." },
          { text: "Even experienced mountaineers find sudden whiteouts along the ridge extremely hazardous.", incorrect: false },
          { text: "Although the argument sounded compelling at first, the evidence was rather weak.", incorrect: false },
          { text: "Her acoustic guitar is completely spotless despite twenty years of touring.", incorrect: false },
          { text: "The updated policy is far more transparent than the guidelines it replaced.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l4-r4",
        options: [
          { text: "Because the storm knocked out the main line, the village was totally dark.", incorrect: false },
          { text: "The curator noted that the porcelain bowl was utterly priceless.", incorrect: false },
          { text: "He sounded a little furious when he discovered the shipment had been sent to the wrong port.", incorrect: true, correction: "He sounded absolutely furious when he discovered the shipment had been sent to the wrong port.", explanation: "Furious is an extreme adjective, so use absolutely rather than a little." },
          { text: "Though the mountain pass is slightly steeper, the road surface is much smoother.", incorrect: false },
          { text: "The researchers were completely convinced by the new satellite measurements.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l4-r5",
        options: [
          { text: "Without regular maintenance, mechanical failures become almost inevitable.", incorrect: false },
          { text: "The new concert hall is extremely impressive, though its lobby feels somewhat narrow.", incorrect: false },
          { text: "Her timing during the concerto was more flawless than in the dress rehearsal.", incorrect: true, correction: "Her timing during the concerto was completely flawless.", explanation: "Flawless is a non-gradable adjective (having no flaws), so it does not take more." },
          { text: "After the long flight, the travellers were visibly tired yet still polite.", incorrect: false },
          { text: "The safety inspector declared the bridge completely unacceptable for heavy trucks.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l4-r6",
        options: [
          { text: "The archaeologist described the discovery as utterly extraordinary.", incorrect: false },
          { text: "While the first chapter was fairly accessible, the technical appendix proved very dense.", incorrect: false },
          { text: "We felt extremely terrified when the ferry rolled in the sudden swell.", incorrect: true, correction: "We felt absolutely terrified when the ferry rolled in the sudden swell.", explanation: "Terrified is an extreme adjective, so use absolutely or completely instead of extremely." },
          { text: "The two translations are completely identical in every paragraph except the conclusion.", incorrect: false },
          { text: "Despite its compact size, the portable speaker produces a surprisingly rich sound.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l4-r7",
        options: [
          { text: "The delayed announcement was a little unacceptable given how long clients had waited.", incorrect: true, correction: "The delayed announcement was completely unacceptable given how long clients had waited.", explanation: "Unacceptable describes an absolute limit, so use completely or totally instead of a little." },
          { text: "Although the landscape looked bleak in winter, the spring thaw brought vibrant colours.", incorrect: false },
          { text: "The regional director remained completely calm throughout the press briefing.", incorrect: false },
          { text: "This lightweight alloy is considerably stronger than traditional cast iron.", incorrect: false },
          { text: "The audience was absolutely captivated by the documentary's rare archival footage.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l4-r8",
        options: [
          { text: "Even with modern instruments, predicting exact rainfall weeks ahead is totally impossible.", incorrect: false },
          { text: "The newly restored frescoes look very stunning in the natural morning light.", incorrect: true, correction: "The newly restored frescoes look absolutely stunning in the natural morning light.", explanation: "Stunning is an extreme adjective, so use absolutely instead of very." },
          { text: "Her feedback was quite constructive, helping the team refine the layout.", incorrect: false },
          { text: "Once the final box was packed, the warehouse stood completely empty.", incorrect: false },
          { text: "The coastal route is far more scenic than the inland motorway.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l4-r9",
        options: [
          { text: "The panel's support for the scholarship fund was completely unanimous.", incorrect: false },
          { text: "Although the test seemed fairly straightforward, the final problem was extremely subtle.", incorrect: false },
          { text: "These rare botanical drawings are more irreplaceable than the modern prints.", incorrect: true, correction: "These rare botanical drawings are completely irreplaceable.", explanation: "Irreplaceable is non-gradable and cannot be used with more." },
          { text: "After the heavy snow, the mountain roads became utterly impassable.", incorrect: false },
          { text: "The evening air felt noticeably fresher once the sea breeze picked up.", incorrect: false },
        ],
      },
      {
        id: "adjectives-gradable-non-gradable-l4-r10",
        options: [
          { text: "The auditor found the missing signatures completely baffling.", incorrect: false },
          { text: "While the hotel's exterior looked quite plain, the courtyard inside was serene.", incorrect: false },
          { text: "The team was completely disappointed when the outdoor festival was cancelled.", incorrect: true, correction: "The team was very disappointed when the outdoor festival was cancelled.", explanation: "Disappointed is gradable, so use very or extremely instead of completely." },
          { text: "His refusal to sign the incomplete contract was totally understandable.", incorrect: false },
          { text: "Compared with last quarter, our response times are significantly faster.", incorrect: false },
        ],
      },
    ],
  },
];
