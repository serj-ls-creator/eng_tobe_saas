import type { MistakeLevel } from "@/data/grammar/types";

export const edIngAdjectivesLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use -ed for a person's feeling and -ing for the thing that causes it.",
    items: [
      {
        id: "adjectives-ed-ing-adjectives-l1-r1",
        options: [
          { text: "The film was boring, so we left early.", incorrect: false },
          { text: "I am tired after the long walk.", incorrect: false },
          { text: "The children are excited about the school trip.", incorrect: false },
          { text: "She is interesting in modern art.", incorrect: true, correction: "She is interested in modern art.", explanation: "Use interested (-ed) to describe a person's feeling." },
          { text: "That mountain road looks frightening in the fog.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l1-r2",
        options: [
          { text: "The news was very surprised to everyone in the room.", incorrect: true, correction: "The news was very surprising to everyone in the room.", explanation: "Use surprising (-ing) because the news causes the feeling." },
          { text: "We were surprised when our cousin arrived early.", incorrect: false },
          { text: "This grammar book is very interesting.", incorrect: false },
          { text: "My little brother felt bored during the rainy afternoon.", incorrect: false },
          { text: "The garden is peaceful and relaxing in the evening.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l1-r3",
        options: [
          { text: "The instructions on the box are confusing.", incorrect: false },
          { text: "I felt confused when the street signs disappeared.", incorrect: false },
          { text: "The tennis match was exciting from start to finish.", incorrect: false },
          { text: "He is boring in this history class.", incorrect: true, correction: "He is bored in this history class.", explanation: "Use bored (-ed) to describe how he feels; boring describes what causes boredom." },
          { text: "Our dog was frightened by the loud thunder.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l1-r4",
        options: [
          { text: "The train journey was tiring, so I slept on the sofa.", incorrect: false },
          { text: "They were amazed by the view from the tower.", incorrect: false },
          { text: "This comic book is amusing for young readers.", incorrect: false },
          { text: "My parents are worried about the winter storm.", incorrect: false },
          { text: "The museum tour was very excited for the students.", incorrect: true, correction: "The museum tour was very exciting for the students.", explanation: "The tour causes the feeling of excitement, so use exciting (-ing)." },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l1-r5",
        options: [
          { text: "I am exciting about starting my new job on Monday.", incorrect: true, correction: "I am excited about starting my new job on Monday.", explanation: "Use excited (-ed) to describe how a person feels." },
          { text: "The concert was amazing, and everyone clapped loudly.", incorrect: false },
          { text: "She felt relaxed after a warm cup of tea.", incorrect: false },
          { text: "That loud noise outside is worrying.", incorrect: false },
          { text: "The students were interested in the science experiment.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l1-r6",
        options: [
          { text: "The puzzle was confusing, so we asked for a hint.", incorrect: false },
          { text: "He felt tired after carrying the heavy boxes upstairs.", incorrect: false },
          { text: "That horror story was really frightened.", incorrect: true, correction: "That horror story was really frightening.", explanation: "Use frightening (-ing) because the story causes fear." },
          { text: "We were amused by the monkey at the zoo.", incorrect: false },
          { text: "The evening walk along the beach was very relaxing.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l1-r7",
        options: [
          { text: "The children looked bored while waiting at the airport.", incorrect: false },
          { text: "This science documentary is very surprising.", incorrect: false },
          { text: "She was amazed when she won first prize.", incorrect: false },
          { text: "The climb up the hill was very tired.", incorrect: true, correction: "The climb up the hill was very tiring.", explanation: "The climb causes tiredness, so use tiring (-ing)." },
          { text: "I am confused by the new bus timetable.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l1-r8",
        options: [
          { text: "We felt frightened when the lights suddenly went out.", incorrect: false },
          { text: "The final game of the tournament was exciting.", incorrect: false },
          { text: "My friend is worried about her driving test tomorrow.", incorrect: false },
          { text: "The long speech was very bored for the audience.", incorrect: true, correction: "The long speech was very boring for the audience.", explanation: "Use boring (-ing) because the speech causes boredom." },
          { text: "They are interested in learning how to bake bread.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l1-r9",
        options: [
          { text: "The magic trick was amazing to watch.", incorrect: false },
          { text: "She felt tiring after running five kilometres.", incorrect: true, correction: "She felt tired after running five kilometres.", explanation: "Use tired (-ed) to describe how a person feels." },
          { text: "The rainy weekend was quite boring.", incorrect: false },
          { text: "He was surprised to see his old teacher at the station.", incorrect: false },
          { text: "The warm bath was relaxing after a busy day.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l1-r10",
        options: [
          { text: "They were relaxed during their holiday by the lake.", incorrect: false },
          { text: "The weather report is worrying for local farmers.", incorrect: false },
          { text: "This map is confusing because the streets have no names.", incorrect: false },
          { text: "We were very amusing by the funny cartoon.", incorrect: true, correction: "We were very amused by the funny cartoon.", explanation: "Use amused (-ed) for the people experiencing the feeling." },
          { text: "The kids are excited to open their birthday presents.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Check -ed and -ing adjectives before nouns and after linking verbs.",
    items: [
      {
        id: "adjectives-ed-ing-adjectives-l2-r1",
        options: [
          { text: "It was an embarrassing moment when I forgot my neighbour's name.", incorrect: false },
          { text: "I felt embarrassed when I spilled water on the desk.", incorrect: false },
          { text: "We watched an exciting football match at the stadium.", incorrect: false },
          { text: "The disappointed result made the whole team quiet.", incorrect: true, correction: "The disappointing result made the whole team quiet.", explanation: "The result caused the feeling, so use disappointing (-ing)." },
          { text: "The tired hiker sat down beside the mountain stream.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l2-r2",
        options: [
          { text: "The passengers felt frustrated when the train was delayed again.", incorrect: false },
          { text: "He told an amused story about his first day at work.", incorrect: true, correction: "He told an amusing story about his first day at work.", explanation: "Use amusing (-ing) because the story makes people amused." },
          { text: "She gave a worried look at the dark clouds above us.", incorrect: false },
          { text: "The exhausting climb took nearly four hours.", incorrect: false },
          { text: "The audience seemed thrilled by the orchestra's performance.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l2-r3",
        options: [
          { text: "That buzzing sound in the kitchen is really annoying.", incorrect: false },
          { text: "We felt disappointed when the outdoor market closed early.", incorrect: false },
          { text: "The students were fascinated by the ancient coins in the museum.", incorrect: false },
          { text: "The shocked news spread quickly across the small town.", incorrect: true, correction: "The shocking news spread quickly across the small town.", explanation: "Use shocking (-ing) to describe news that causes shock." },
          { text: "He looked satisfied with the final painting.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l2-r4",
        options: [
          { text: "The confused tourist checked the subway map three times.", incorrect: false },
          { text: "Waiting in a slow queue is a frustrating experience.", incorrect: false },
          { text: "My cousin felt exhausted after moving all the furniture.", incorrect: false },
          { text: "It was a thrilled adventure across the northern islands.", incorrect: true, correction: "It was a thrilling adventure across the northern islands.", explanation: "The adventure causes excitement, so use thrilling (-ing)." },
          { text: "The customer seemed annoyed by the missing price tag.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l2-r5",
        options: [
          { text: "She sounded surprised when I called from the airport.", incorrect: false },
          { text: "The fascinated documentary explained how whales navigate.", incorrect: true, correction: "The fascinating documentary explained how whales navigate.", explanation: "Use fascinating (-ing) for a documentary that interests viewers." },
          { text: "I had a relaxing afternoon reading in the garden.", incorrect: false },
          { text: "The shocked neighbours gathered outside after the storm.", incorrect: false },
          { text: "Finishing the project on time was a satisfying achievement.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l2-r6",
        options: [
          { text: "The exhausted runner drank two bottles of water.", incorrect: false },
          { text: "We heard a frightening noise from the old attic.", incorrect: false },
          { text: "The instructions on the form looked confused to everyone.", incorrect: true, correction: "The instructions on the form looked confusing to everyone.", explanation: "Instructions cause confusion, so use confusing (-ing)." },
          { text: "They were thrilled to receive tickets for the final.", incorrect: false },
          { text: "That constant tapping on the window became very irritating.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l2-r7",
        options: [
          { text: "It was a disappointed end to a promising season.", incorrect: true, correction: "It was a disappointing end to a promising season.", explanation: "The end caused disappointment, so use disappointing (-ing)." },
          { text: "The amazed child stared at the giant whale skeleton.", incorrect: false },
          { text: "Reading by the fireplace is a comforting habit in winter.", incorrect: false },
          { text: "She became frustrated when the printer stopped working.", incorrect: false },
          { text: "He wrote an interesting article about local bridges.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l2-r8",
        options: [
          { text: "The annoyed driver honked twice at the blocked gate.", incorrect: false },
          { text: "We had an exhausting week preparing for the exhibition.", incorrect: false },
          { text: "The surprised guests smiled when the music started.", incorrect: false },
          { text: "That was an embarrassed mistake during the live broadcast.", incorrect: true, correction: "That was an embarrassing mistake during the live broadcast.", explanation: "A mistake causes embarrassment, so use embarrassing (-ing)." },
          { text: "The satisfying meal warmed everyone up after the hike.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l2-r9",
        options: [
          { text: "The worried parent waited by the school entrance.", incorrect: false },
          { text: "That loud alarm is an irritated sound at six in the morning.", incorrect: true, correction: "That loud alarm is an irritating sound at six in the morning.", explanation: "Use irritating (-ing) for a sound that annoys people." },
          { text: "She felt satisfied after cleaning the entire workshop.", incorrect: false },
          { text: "The thrilling roller coaster made everyone shout with joy.", incorrect: false },
          { text: "They seemed bored during the two-hour safety video.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l2-r10",
        options: [
          { text: "The fascinating exhibition attracted thousands of visitors.", incorrect: false },
          { text: "He looked confused as he read the handwritten note.", incorrect: false },
          { text: "A refreshing breeze blew across the harbour at noon.", incorrect: false },
          { text: "The frightened cat hid under the wooden table.", incorrect: false },
          { text: "She felt exhausting after teaching four classes in a row.", incorrect: true, correction: "She felt exhausted after teaching four classes in a row.", explanation: "Use exhausted (-ed) to describe how a person feels." },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Distinguish feelings from causes in longer sentences and when describing people.",
    items: [
      {
        id: "adjectives-ed-ing-adjectives-l3-r1",
        options: [
          { text: "Our tour guide is very interesting because she knows so many local stories.", incorrect: false },
          { text: "Our tour guide is very interested in the history of the old port.", incorrect: false },
          { text: "Because the hike was exhausting, the students felt exhausted by dusk.", incorrect: false },
          { text: "The speaker was so bored that half the audience checked their watches.", incorrect: true, correction: "The speaker was so boring that half the audience checked their watches.", explanation: "A person who makes others feel bored is boring (-ing), not bored." },
          { text: "Although the instructions looked confusing at first, they were easy to follow.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l3-r2",
        options: [
          { text: "Everyone was surprised by how quickly the repair crew finished.", incorrect: false },
          { text: "The children were fascinated by the brightly painted wooden puppets.", incorrect: false },
          { text: "He is an annoyed colleague because he always interrupts during meetings.", incorrect: true, correction: "He is an annoying colleague because he always interrupts during meetings.", explanation: "Use annoying (-ing) because he causes annoyance to other people." },
          { text: "Since the weather forecast was worrying, we postponed the boat trip.", incorrect: false },
          { text: "She was disappointed with the colour of the curtains she ordered online.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l3-r3",
        options: [
          { text: "The visitors seemed amazed at the size of the ancient stone theatre.", incorrect: false },
          { text: "Even though the comedian was amusing, the front row stayed quiet.", incorrect: false },
          { text: "I was shocked by the sudden drop in temperature overnight.", incorrect: false },
          { text: "The manager was satisfying with the team's progress on the new website.", incorrect: true, correction: "The manager was satisfied with the team's progress on the new website.", explanation: "Use satisfied (-ed) to describe the manager's feeling." },
          { text: "Walking through the quiet pine forest was a refreshing break from the city.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l3-r4",
        options: [
          { text: "The students felt frustrating when the Wi-Fi stopped working during the quiz.", incorrect: true, correction: "The students felt frustrated when the Wi-Fi stopped working during the quiz.", explanation: "Use frustrated (-ed) to describe how the students felt." },
          { text: "My aunt is an inspiring teacher who encourages her class to ask questions.", incorrect: false },
          { text: "We were excited about visiting the newly opened maritime museum.", incorrect: false },
          { text: "The long delay at border control was frustrating for all the passengers.", incorrect: false },
          { text: "He felt embarrassed when he realised he was wearing two different socks.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l3-r5",
        options: [
          { text: "Because the novel's ending was surprising, readers talked about it for weeks.", incorrect: false },
          { text: "She grew bored with the repetitive exercise and switched to a harder task.", incorrect: false },
          { text: "The documentary about deep-sea explorers was truly fascinating.", incorrect: false },
          { text: "The neighbours were frightening when the stray dog barked at the gate.", incorrect: true, correction: "The neighbours were frightened when the stray dog barked at the gate.", explanation: "Use frightened (-ed) for the people experiencing fear." },
          { text: "Our new coach is an encouraging leader who notices every small improvement.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l3-r6",
        options: [
          { text: "Although the climb was tiring, nobody regretted reaching the viewpoint.", incorrect: false },
          { text: "The customer was annoyed about the extra delivery fee on the invoice.", incorrect: false },
          { text: "It is amazed how much the town has changed over the past five years.", incorrect: true, correction: "It is amazing how much the town has changed over the past five years.", explanation: "Use amazing (-ing) to describe the fact or situation that causes amazement." },
          { text: "We were relieved to hear that the missing suitcase had been found.", incorrect: false },
          { text: "His confusing explanation left the new interns with even more questions.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l3-r7",
        options: [
          { text: "My brother is interested in astronomy and spends hours watching the night sky.", incorrect: false },
          { text: "The thrilling final scene kept everyone in the cinema completely silent.", incorrect: false },
          { text: "She was embarrassing when her phone rang during the quiet ceremony.", incorrect: true, correction: "She was embarrassed when her phone rang during the quiet ceremony.", explanation: "Use embarrassed (-ed) to describe her feeling." },
          { text: "That constant humming from the old refrigerator is quite irritating.", incorrect: false },
          { text: "After a relaxing weekend in the mountains, we returned to work refreshed.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l3-r8",
        options: [
          { text: "The commuters were frustrated by the unexpected closure of the bridge.", incorrect: false },
          { text: "Our host was a charming and amused storyteller who kept us laughing.", incorrect: true, correction: "Our host was a charming and amusing storyteller who kept us laughing.", explanation: "Use amusing (-ing) because the storyteller made the guests laugh." },
          { text: "I am worried about leaving the bicycles unlocked outside the station.", incorrect: false },
          { text: "The museum's interactive display was especially exciting for younger visitors.", incorrect: false },
          { text: "They felt satisfied after planting twenty young trees along the path.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l3-r9",
        options: [
          { text: "When the power returned, the guests were visibly relieved.", incorrect: false },
          { text: "The shocking report revealed how much plastic enters the river each year.", incorrect: false },
          { text: "He felt disappointing that his application arrived after the deadline.", incorrect: true, correction: "He felt disappointed that his application arrived after the deadline.", explanation: "Use disappointed (-ed) to describe how he felt." },
          { text: "Because the instructions were unclear, several applicants felt confused.", incorrect: false },
          { text: "She is a motivating mentor who helps young designers build confidence.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l3-r10",
        options: [
          { text: "The audience was thrilled when the band returned for an encore.", incorrect: false },
          { text: "Spending six hours in heavy traffic can be an exhausting ordeal.", incorrect: false },
          { text: "The children were very amusing by the magician's disappearing coins.", incorrect: true, correction: "The children were very amused by the magician's disappearing coins.", explanation: "Use amused (-ed) for the children's reaction." },
          { text: "Although the exam looked intimidating, the first section was straightforward.", incorrect: false },
          { text: "We were surprised at how warm the water felt in early October.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle -ed and -ing errors in complex clauses and nuanced contexts.",
    items: [
      {
        id: "adjectives-ed-ing-adjectives-l4-r1",
        options: [
          { text: "Although the lecturer was clearly exhausted, she answered every question patiently.", incorrect: false },
          { text: "The committee seemed encouraged by the steady rise in course completions.", incorrect: false },
          { text: "We found the three-part documentary deeply moved and thoughtfully edited.", incorrect: true, correction: "We found the three-part documentary deeply moving and thoughtfully edited.", explanation: "Use moving (-ing) because the documentary caused the emotional response." },
          { text: "Despite the discouraging forecast, the volunteers arrived at dawn as planned.", incorrect: false },
          { text: "Many first-time visitors feel overwhelmed by the sheer scale of the central market.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l4-r2",
        options: [
          { text: "The manager found the incomplete audit report deeply frustrated.", incorrect: true, correction: "The manager found the incomplete audit report deeply frustrating.", explanation: "The report caused frustration, so use frustrating (-ing) after found the report." },
          { text: "Anyone unfamiliar with technical jargon might find the manual intimidating.", incorrect: false },
          { text: "Having waited for hours without an update, the passengers grew increasingly irritated.", incorrect: false },
          { text: "The architect presented a convincing argument for preserving the stone facade.", incorrect: false },
          { text: "She remained remarkably composed even when the situation became alarming.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l4-r3",
        options: [
          { text: "The sudden change in policy left both staff and clients thoroughly puzzled.", incorrect: false },
          { text: "While the early data looked promising, the final figures were somewhat disappointing.", incorrect: false },
          { text: "He felt deeply inspiring after attending the design workshop in Copenhagen.", incorrect: true, correction: "He felt deeply inspired after attending the design workshop in Copenhagen.", explanation: "Use inspired (-ed) to describe how he felt after attending the workshop." },
          { text: "What makes the film so compelling is its quiet attention to everyday detail.", incorrect: false },
          { text: "The residents were understandably alarmed when the river rose past the embankment.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l4-r4",
        options: [
          { text: "Even experienced climbers can find the sudden fog along the ridge disorienting.", incorrect: false },
          { text: "The audience was clearly convinced by the researcher's careful evidence.", incorrect: false },
          { text: "Reading the handwritten letters from a century ago was a fascinated experience.", incorrect: true, correction: "Reading the handwritten letters from a century ago was a fascinating experience.", explanation: "An experience that fascinates someone is fascinating (-ing)." },
          { text: "Though initially intimidated by the software, the interns mastered it within a week.", incorrect: false },
          { text: "It was reassuring to see that the backup generator started within seconds.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l4-r5",
        options: [
          { text: "The constant noise from the construction site proved extremely distracting.", incorrect: false },
          { text: "After reviewing the conflicting witness statements, the investigators were puzzled.", incorrect: false },
          { text: "She sounded genuinely relieved when the missing parcel finally arrived.", incorrect: false },
          { text: "The new interns felt overwhelming by the number of files on their first morning.", incorrect: true, correction: "The new interns felt overwhelmed by the number of files on their first morning.", explanation: "Use overwhelmed (-ed) to describe how the interns felt." },
          { text: "His remarks were so entertaining that nobody noticed how late it had grown.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l4-r6",
        options: [
          { text: "Despite the exhausting schedule, the orchestra gave an inspired performance.", incorrect: false },
          { text: "The journalists were disturbed by the lack of transparency in the official statement.", incorrect: false },
          { text: "That abrupt ending left many readers more confusing than satisfied.", incorrect: true, correction: "That abrupt ending left many readers more confused than satisfied.", explanation: "Use confused (-ed) to describe the readers' state of mind." },
          { text: "Learning a new instrument can be frustrating at first, yet deeply rewarding later.", incorrect: false },
          { text: "The board appeared satisfied with the revised budget for the coming year.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l4-r7",
        options: [
          { text: "Her calm tone was reassuring to everyone waiting in the departure lounge.", incorrect: false },
          { text: "The students felt motivating by the guest speaker's practical career advice.", incorrect: true, correction: "The students felt motivated by the guest speaker's practical career advice.", explanation: "Use motivated (-ed) to describe how the students felt." },
          { text: "Although the puzzle looked deceptively simple, the final step was baffling.", incorrect: false },
          { text: "Many commuters are discouraged by the repeated fare increases this year.", incorrect: false },
          { text: "The curator offered an illuminating tour of the restored frescoes.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l4-r8",
        options: [
          { text: "We were deeply moved by the violinist's interpretation of the slow movement.", incorrect: false },
          { text: "The sudden silence in the crowded hall was almost unsettling.", incorrect: false },
          { text: "Several hikers became alarming when the trail markers faded in the mist.", incorrect: true, correction: "Several hikers became alarmed when the trail markers faded in the mist.", explanation: "Use alarmed (-ed) after became to describe the hikers' feeling." },
          { text: "Finding an uncrowded cove along that busy coast was a pleasant surprise.", incorrect: false },
          { text: "The report's conclusions are disturbing enough to warrant an immediate review.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l4-r9",
        options: [
          { text: "The team remained remarkably focused despite the distracting phone calls.", incorrect: false },
          { text: "He gave a rather embarrassed laugh after dropping his stack of notes.", incorrect: false },
          { text: "The long-awaited sequel was nowhere near as captivating as the original film.", incorrect: false },
          { text: "Without clear feedback, junior writers can easily feel discouraging.", incorrect: true, correction: "Without clear feedback, junior writers can easily feel discouraged.", explanation: "Use discouraged (-ed) to describe how the writers feel." },
          { text: "It is refreshing to read a review that weighs both strengths and flaws fairly.", incorrect: false },
        ],
      },
      {
        id: "adjectives-ed-ing-adjectives-l4-r10",
        options: [
          { text: "The panel found the candidate's portfolio both original and thoroughly convincing.", incorrect: false },
          { text: "Although she looked exhausted, her enthusiasm for the project was infectious.", incorrect: false },
          { text: "The delayed announcement caused an irritated wait for everyone in the lobby.", incorrect: true, correction: "The delayed announcement caused an irritating wait for everyone in the lobby.", explanation: "A wait that irritates people is irritating (-ing), not irritated." },
          { text: "Once the technical issue was resolved, the presenter seemed visibly relaxed.", incorrect: false },
          { text: "The museum's latest exhibition offers a thought-provoking look at urban design.", incorrect: false },
        ],
      },
    ],
  },
];
