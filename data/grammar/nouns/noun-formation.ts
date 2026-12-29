import type { MistakeLevel } from "@/data/grammar/types";

export const nounFormationLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use noun forms with -er, -or, -tion, -ment, and -ness instead of verbs or adjectives.",
    items: [
      {
        id: "nouns-noun-formation-l1-r1",
        options: [
          { text: "Her explanation of the rule was very clear.", incorrect: false },
          { text: "The museum welcomed many visitors on Sunday.", incorrect: false },
          { text: "Our teacher gave us extra time for the quiz.", incorrect: false },
          { text: "The decide to move to another city was difficult.", incorrect: true, correction: "The decision to move to another city was difficult.", explanation: "Use the noun decision, not the verb decide, after the." },
          { text: "We signed a simple agreement before starting.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l1-r2",
        options: [
          { text: "Thank you for your kind during our stay.", incorrect: true, correction: "Thank you for your kindness during our stay.", explanation: "Use the noun kindness after your, not the adjective kind." },
          { text: "My cousin wants to become a professional writer.", incorrect: false },
          { text: "The darkness made it hard to see the path.", incorrect: false },
          { text: "She is a talented actor in the local theatre.", incorrect: false },
          { text: "Good education helps students build confidence.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l1-r3",
        options: [
          { text: "The bus driver stopped near the library.", incorrect: false },
          { text: "Their friendship lasted for more than twenty years.", incorrect: false },
          { text: "The inventer of this small lamp lived in York.", incorrect: true, correction: "The inventor of this small lamp lived in York.", explanation: "The noun from invent ends in -or (inventor), not -er." },
          { text: "Regular exercise is good for your health.", incorrect: false },
          { text: "The development of the new park took two summers.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l1-r4",
        options: [
          { text: "Every visiter must sign in at the front desk.", incorrect: true, correction: "Every visitor must sign in at the front desk.", explanation: "The noun from visit is spelled visitor, with -or." },
          { text: "The painter cleaned his brushes after class.", incorrect: false },
          { text: "We noticed a big difference between the two maps.", incorrect: false },
          { text: "Her kindness made the new student feel welcome.", incorrect: false },
          { text: "This information is useful for travellers.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l1-r5",
        options: [
          { text: "The runners waited behind the white line.", incorrect: false },
          { text: "Our school organised a trip to the science museum.", incorrect: false },
          { text: "He showed great patience with the young learners.", incorrect: false },
          { text: "There is a real possibility of rain tonight.", incorrect: false },
          { text: "She gave a very clear explain of the grammar.", incorrect: true, correction: "She gave a very clear explanation of the grammar.", explanation: "Use the noun explanation after a very clear, not the verb explain." },
        ],
      },
      {
        id: "nouns-noun-formation-l1-r6",
        options: [
          { text: "The singer performed three folk songs.", incorrect: false },
          { text: "We saw an amazing perform at the city hall.", incorrect: true, correction: "We saw an amazing performance at the city hall.", explanation: "Use the noun performance after an amazing, not the verb perform." },
          { text: "The children enjoyed the outdoor activity.", incorrect: false },
          { text: "Safety is always our first concern on the boat.", incorrect: false },
          { text: "He works as a baker near the central square.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l1-r7",
        options: [
          { text: "There was a sudden dark when the lights went out.", incorrect: true, correction: "There was a sudden darkness when the lights went out.", explanation: "Use the noun darkness after a sudden, not the adjective dark." },
          { text: "My sister is a careful driver in winter.", incorrect: false },
          { text: "The manager sent an invitation to every team member.", incorrect: false },
          { text: "We need your signature on the bottom line.", incorrect: false },
          { text: "The students celebrated the completion of their project.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l1-r8",
        options: [
          { text: "Her collection of old postcards is quite large.", incorrect: false },
          { text: "The swimmer reached the shore before sunset.", incorrect: false },
          { text: "We had a short discussion about the summer timetable.", incorrect: false },
          { text: "The new library is a wonderful improve for our town.", incorrect: true, correction: "The new library is a wonderful improvement for our town.", explanation: "Use the noun improvement after a wonderful, not the verb improve." },
          { text: "Laughter could be heard from the courtyard.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l1-r9",
        options: [
          { text: "The sailer tied the small boat to the wooden post.", incorrect: true, correction: "The sailor tied the small boat to the wooden post.", explanation: "The noun from sail is spelled sailor, ending in -or." },
          { text: "Happiness often comes from simple daily habits.", incorrect: false },
          { text: "She received a medal for her bravery.", incorrect: false },
          { text: "The reader finished the chapter before dinner.", incorrect: false },
          { text: "Good communication saves time at work.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l1-r10",
        options: [
          { text: "The dancer practised for two hours every morning.", incorrect: false },
          { text: "We reached a fair agreement after the meeting.", incorrect: false },
          { text: "There is a lot of excitement before the festival.", incorrect: false },
          { text: "We need to check the inform before printing the leaflet.", incorrect: true, correction: "We need to check the information before printing the leaflet.", explanation: "Use the noun information after the, not the verb inform." },
          { text: "The gardener watered all the young trees.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Check spelling changes and choose the right noun suffix (-ness, -ity, -tion, -ment, -er/-or).",
    items: [
      {
        id: "nouns-noun-formation-l2-r1",
        options: [
          { text: "Happiness is something everyone hopes to find.", incorrect: false },
          { text: "The runner drank two glasses of water after the race.", incorrect: false },
          { text: "She wrote a detailed explanation of the science experiment.", incorrect: false },
          { text: "Their hapiness was obvious when they heard the good news.", incorrect: true, correction: "Their happiness was obvious when they heard the good news.", explanation: "Happy ends in consonant + y, so change y to i before adding -ness (happiness)." },
          { text: "Water safety is taught to every student in summer.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l2-r2",
        options: [
          { text: "We discussed the possibility of opening a weekend café.", incorrect: false },
          { text: "His explaination helped everyone understand the timetable.", incorrect: true, correction: "His explanation helped everyone understand the timetable.", explanation: "Explain loses the i when forming the noun explanation." },
          { text: "The city is investing in the development of cycle paths.", incorrect: false },
          { text: "A helpful librarian showed us where the atlases are kept.", incorrect: false },
          { text: "She felt a wave of sadness when her friend moved away.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l2-r3",
        options: [
          { text: "Regular practice leads to steady improvement.", incorrect: false },
          { text: "The speaker reminded us of the importance of clear notes.", incorrect: false },
          { text: "Wear a helmet for your own safeness on the mountain trail.", incorrect: true, correction: "Wear a helmet for your own safety on the mountain trail.", explanation: "The standard noun from safe is safety, not safeness." },
          { text: "The director approved our travel arrangements.", incorrect: false },
          { text: "Her creativity makes every poster stand out.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l2-r4",
        options: [
          { text: "There is a strong possibleness that the ferry will leave early.", incorrect: true, correction: "There is a strong possibility that the ferry will leave early.", explanation: "Possible forms the noun possibility, not possibleness." },
          { text: "The swimmer trained every morning at six o'clock.", incorrect: false },
          { text: "We appreciated the quietness of the mountain cabin.", incorrect: false },
          { text: "The company announced a reduction in plastic packaging.", incorrect: false },
          { text: "He showed remarkable kindness to the lost tourist.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l2-r5",
        options: [
          { text: "The celebration lasted until late in the evening.", incorrect: false },
          { text: "She is a skilled editor at a local publishing house.", incorrect: false },
          { text: "The weather forecast gave us plenty of warning.", incorrect: false },
          { text: "He has a deep curiosity about how old clocks work.", incorrect: false },
          { text: "Making the final decidement took the committee two hours.", incorrect: true, correction: "Making the final decision took the committee two hours.", explanation: "Decide forms the noun decision, not decidement." },
        ],
      },
      {
        id: "nouns-noun-formation-l2-r6",
        options: [
          { text: "The popularity of evening classes has grown this year.", incorrect: false },
          { text: "Our teacher stressed the importantness of reading aloud.", incorrect: true, correction: "Our teacher stressed the importance of reading aloud.", explanation: "Important forms the noun importance, not importantness." },
          { text: "A friendly neighbour helped us carry the heavy sofa.", incorrect: false },
          { text: "The sudden darkness startled the birds in the courtyard.", incorrect: false },
          { text: "We celebrated their engagement with a small dinner.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l2-r7",
        options: [
          { text: "The runer crossed the finish line ahead of the pack.", incorrect: true, correction: "The runner crossed the finish line ahead of the pack.", explanation: "Double the final n in run before adding -er (runner)." },
          { text: "Her description of the coastal village was very vivid.", incorrect: false },
          { text: "The charity relies on the generosity of local donors.", incorrect: false },
          { text: "Good preparation makes any presentation feel calmer.", incorrect: false },
          { text: "The children showed great excitement before the trip.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l2-r8",
        options: [
          { text: "The arrival of the morning train was delayed by fog.", incorrect: false },
          { text: "He felt a sense of loneliness during his first week abroad.", incorrect: false },
          { text: "The darkity of the forest made it hard to follow the path.", incorrect: true, correction: "The darkness of the forest made it hard to follow the path.", explanation: "Dark forms the noun darkness with -ness, not -ity." },
          { text: "She is a talented translator of French poetry.", incorrect: false },
          { text: "The community garden is a wonderful achievement.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l2-r9",
        options: [
          { text: "The registration desk opens at eight tomorrow morning.", incorrect: false },
          { text: "His lazyness caused him to miss the early bus again.", incorrect: true, correction: "His laziness caused him to miss the early bus again.", explanation: "Change y to i in lazy before adding -ness (laziness)." },
          { text: "We admired the beauty of the snow-covered peaks.", incorrect: false },
          { text: "The instructor demonstrated the safest way to tie the knot.", incorrect: false },
          { text: "There was a brief interruption during the broadcast.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l2-r10",
        options: [
          { text: "The invitation included a small map of the harbour.", incorrect: false },
          { text: "Her polite behaviour impressed everyone at the interview.", incorrect: false },
          { text: "The new regulation aims to improve road safety.", incorrect: false },
          { text: "The acter forgot one line during the dress rehearsal.", incorrect: true, correction: "The actor forgot one line during the dress rehearsal.", explanation: "The noun from act is spelled actor, with -or." },
          { text: "We noticed an immediate improvement in sound quality.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Choose accurate noun suffixes (-ance/-ence, -ship, -ment, -ity) and check countability in longer sentences.",
    items: [
      {
        id: "nouns-noun-formation-l3-r1",
        options: [
          { text: "The choir's performance at the autumn festival received warm applause.", incorrect: false },
          { text: "She spoke with quiet confidence throughout the entire interview.", incorrect: false },
          { text: "Annual membership includes free entry to all regional exhibitions.", incorrect: false },
          { text: "They gave me many useful informations about the ferry timetable.", incorrect: true, correction: "They gave me a lot of useful information about the ferry timetable.", explanation: "Information is uncountable after formation, so do not use many or add -s." },
          { text: "Although the climb was tiring, reaching the summit felt like a real achievement.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l3-r2",
        options: [
          { text: "Good leadership requires both clear vision and careful listening.", incorrect: false },
          { text: "The difference between the two proposals became obvious after the briefing.", incorrect: false },
          { text: "The orchestra gave an unforgettable performment in the stone chapel.", incorrect: true, correction: "The orchestra gave an unforgettable performance in the stone chapel.", explanation: "Perform forms the noun performance, not performment." },
          { text: "Because of his patience, even nervous beginners felt comfortable.", incorrect: false },
          { text: "Her childhood in a seaside town inspired many of her stories.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l3-r3",
        options: [
          { text: "The laboratory's expansion will allow two more research teams to work there.", incorrect: false },
          { text: "After six months of practice, his fluency in Italian was impressive.", incorrect: false },
          { text: "Her confidentness helped calm the whole team before the presentation.", incorrect: true, correction: "Her confidence helped calm the whole team before the presentation.", explanation: "Confident forms the noun confidence (-ence), not confidentness." },
          { text: "We appreciated the hospitality shown by our hosts in Lisbon.", incorrect: false },
          { text: "The committee's decision was announced shortly before noon.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l3-r4",
        options: [
          { text: "There is a noticeable differance between the spring and winter schedules.", incorrect: true, correction: "There is a noticeable difference between the spring and winter schedules.", explanation: "Different forms difference with -ence, not -ance." },
          { text: "The scholarship covers tuition as well as basic travel expenses.", incorrect: false },
          { text: "Their partnership has produced three award-winning documentaries.", incorrect: false },
          { text: "Even after the renovation, the building kept its historic appearance.", incorrect: false },
          { text: "Without proper maintenance, wooden boats quickly deteriorate.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l3-r5",
        options: [
          { text: "The journalist's investigation uncovered several forgotten letters.", incorrect: false },
          { text: "She showed great flexibility when the meeting was moved to Friday.", incorrect: false },
          { text: "The new memberment card must be scanned at the library entrance.", incorrect: true, correction: "The new membership card must be scanned at the library entrance.", explanation: "Member forms membership (-ship), not memberment." },
          { text: "His absence from the rehearsal was due to a delayed flight.", incorrect: false },
          { text: "The town celebrated the restoration of the old clock tower.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l3-r6",
        options: [
          { text: "We need written permission before photographing any archival maps.", incorrect: false },
          { text: "The teacher praised the student's curiosity and careful research.", incorrect: false },
          { text: "Teaching young swimmers takes endless patientness and calm encouragement.", incorrect: true, correction: "Teaching young swimmers takes endless patience and calm encouragement.", explanation: "Patient forms the noun patience (-ence), not patientness." },
          { text: "The neighbourhood organised a street market for local bakers.", incorrect: false },
          { text: "Her reliability makes her the first person people call in a crisis.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l3-r7",
        options: [
          { text: "Completing the marathon in under four hours was a proud achievation.", incorrect: true, correction: "Completing the marathon in under four hours was a proud achievement.", explanation: "Achieve forms the noun achievement (-ment), not achievation." },
          { text: "The island's economy depends heavily on seasonal tourism.", incorrect: false },
          { text: "Attendance at the evening seminar was higher than last month.", incorrect: false },
          { text: "She offered a thoughtful comparison between the two translations.", incorrect: false },
          { text: "The museum's collection of ceramics attracts visitors year-round.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l3-r8",
        options: [
          { text: "His explanation of the delay sounded completely reasonable.", incorrect: false },
          { text: "The volunteers showed remarkable determination during the clean-up.", incorrect: false },
          { text: "Their strong friendness began when they shared a studio in college.", incorrect: true, correction: "Their strong friendship began when they shared a studio in college.", explanation: "Friend forms the abstract noun friendship (-ship), not friendness." },
          { text: "Regular attendance is essential for mastering a new language.", incorrect: false },
          { text: "The architect's proposal balanced cost with long-term durability.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l3-r9",
        options: [
          { text: "The clinic's reputation for thorough care has grown steadily.", incorrect: false },
          { text: "We felt genuine relief when the missing parcel arrived safely.", incorrect: false },
          { text: "She received several encouragements from her mentor before the audition.", incorrect: true, correction: "She received a lot of encouragement from her mentor before the audition.", explanation: "Encouragement is normally uncountable and does not take plural -s here." },
          { text: "The announcement of the scholarship winners will take place at noon.", incorrect: false },
          { text: "Good organisation helps keep complex projects on schedule.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l3-r10",
        options: [
          { text: "The availability of fresh produce changes with each season.", incorrect: false },
          { text: "He spoke with remarkable clarity during the panel discussion.", incorrect: false },
          { text: "The new regulation caused some confusement among part-time staff.", incorrect: true, correction: "The new regulation caused some confusion among part-time staff.", explanation: "Confuse forms the noun confusion (-sion), not confusement." },
          { text: "The supervisor's approval is required for all equipment orders.", incorrect: false },
          { text: "Her persistence eventually paid off when the grant was approved.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle stem-changing noun formations and abstract noun errors in complex clauses.",
    items: [
      {
        id: "nouns-noun-formation-l4-r1",
        options: [
          { text: "Accurate pronunciation takes consistent listening and practice.", incorrect: false },
          { text: "The maintenance of historic stone bridges requires specialist skills.", incorrect: false },
          { text: "Her generosity toward young researchers has funded three fellowships.", incorrect: false },
          { text: "The student's pronounciation improved noticeably after the phonetics workshop.", incorrect: true, correction: "The student's pronunciation improved noticeably after the phonetics workshop.", explanation: "Pronounce changes its stem to pronunciation (no o before nunciation)." },
          { text: "High accuracy in data entry prevents costly errors later.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l4-r2",
        options: [
          { text: "The strength of the oak beams kept the roof intact during the gale.", incorrect: false },
          { text: "The committee praised the accurateness of the quarterly audit.", incorrect: true, correction: "The committee praised the accuracy of the quarterly audit.", explanation: "Accurate forms the standard noun accuracy, not accurateness." },
          { text: "A detailed description of the route appears on the back of the leaflet.", incorrect: false },
          { text: "Her perseverance through three difficult drafts finally paid off.", incorrect: false },
          { text: "The museum's efficiency in handling loans impressed international partners.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l4-r3",
        options: [
          { text: "The hotel's generousness to stranded travellers during the storm was widely praised.", incorrect: true, correction: "The hotel's generosity to stranded travellers during the storm was widely praised.", explanation: "Generous forms the noun generosity, not generousness." },
          { text: "Measuring the width of the narrow doorway saved us from ordering the wrong desk.", incorrect: false },
          { text: "The reception at the embassy was attended by scholars from twelve countries.", incorrect: false },
          { text: "He felt a sharp pang of anxiety before stepping onto the stage.", incorrect: false },
          { text: "The variety of wildflowers on the hillside peaks in late May.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l4-r4",
        options: [
          { text: "Although the climb was steep, the sheer depth of the canyon amazed us.", incorrect: false },
          { text: "The agency's reluctance to share raw figures raised several questions.", incorrect: false },
          { text: "Regular maintainance of the filtration unit prevents unexpected breakdowns.", incorrect: true, correction: "Regular maintenance of the filtration unit prevents unexpected breakdowns.", explanation: "Maintain changes its stem to maintenance (with ten, not tain)." },
          { text: "The length of the coastal trail makes it better suited for a two-day hike.", incorrect: false },
          { text: "Her fluency in Mandarin proved invaluable during the trade delegation.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l4-r5",
        options: [
          { text: "The clarity of the revised guidelines reduced confusion across all branches.", incorrect: false },
          { text: "The witness gave a thorough describtion of the van seen near the gate.", incorrect: true, correction: "The witness gave a thorough description of the van seen near the gate.", explanation: "Describe changes b to p before -tion (description)." },
          { text: "Their resilience after the flood inspired volunteers from neighbouring towns.", incorrect: false },
          { text: "The growth of remote work has reshaped how small studios operate.", incorrect: false },
          { text: "He was commended for his integrity throughout the investigation.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l4-r6",
        options: [
          { text: "The physicist's curiosity led to an unexpected breakthrough in optics.", incorrect: false },
          { text: "We admired the warmth and spontaneity of the chamber performance.", incorrect: false },
          { text: "Her anxiousness about the upcoming audition kept her awake past midnight.", incorrect: true, correction: "Her anxiety about the upcoming audition kept her awake past midnight.", explanation: "The standard abstract noun from anxious is anxiety." },
          { text: "The height of the lighthouse made it visible twenty miles out to sea.", incorrect: false },
          { text: "Strict adherence to safety protocols is mandatory in every lab.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l4-r7",
        options: [
          { text: "The efficientness of the new booking system cut waiting times in half.", incorrect: true, correction: "The efficiency of the new booking system cut waiting times in half.", explanation: "Efficient forms the noun efficiency (-cy), not efficientness." },
          { text: "His refusal to compromise on quality earned the workshop lasting respect.", incorrect: false },
          { text: "The preservation of medieval manuscripts demands stable humidity.", incorrect: false },
          { text: "She demonstrated remarkable composure when the microphone failed.", incorrect: false },
          { text: "A shortage of skilled carpenters delayed the roof restoration.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l4-r8",
        options: [
          { text: "The depth of her research is evident in every footnote.", incorrect: false },
          { text: "Their persistence in testing every hypothesis eventually yielded clear results.", incorrect: false },
          { text: "The curiousity of the young apprentices made the workshop lively.", incorrect: true, correction: "The curiosity of the young apprentices made the workshop lively.", explanation: "Curious drops the u before -ity: curiosity." },
          { text: "The cancellation of the ferry forced passengers to take the coastal bus.", incorrect: false },
          { text: "We welcomed the transparency of the annual financial summary.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l4-r9",
        options: [
          { text: "The variety of courses offered this term reflects growing student demand.", incorrect: false },
          { text: "He spoke with great sincerity about the challenges facing rural schools.", incorrect: false },
          { text: "The strongness of the coastal winds forced the harbour to close.", incorrect: true, correction: "The strength of the coastal winds forced the harbour to close.", explanation: "Strong forms the irregular noun strength, not strongness." },
          { text: "Her expertise in acoustic design transformed the old auditorium.", incorrect: false },
          { text: "The promptness of the emergency crew prevented further damage.", incorrect: false },
        ],
      },
      {
        id: "nouns-noun-formation-l4-r10",
        options: [
          { text: "The omission of two key dates made the timeline harder to follow.", incorrect: false },
          { text: "Their collaboration across three universities produced a landmark atlas.", incorrect: false },
          { text: "We questioned the reliablety of the unverified weather data.", incorrect: true, correction: "We questioned the reliability of the unverified weather data.", explanation: "Reliable changes -ble to -bility to form reliability." },
          { text: "The simplicity of the layout makes the app intuitive for first-time users.", incorrect: false },
          { text: "A sudden burst of applause greeted the soloist as she returned.", incorrect: false },
        ],
      },
    ],
  },
];
