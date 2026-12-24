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

export const willWouldMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use will and won't to talk about future actions, decisions, and predictions.",
    items: [
      question("modals-will-would-l1-r1", [
        "I will call you as soon as the train arrives.",
        "The shop will open at nine tomorrow morning.",
        "We won't need a taxi if the bus is on time.",
        "She will send the revised timetable this afternoon.",
      ], "She will to send the revised timetable this afternoon.", 0, "She will send the revised timetable this afternoon.", "Will is followed by the base form send, without to."),
      question("modals-will-would-l1-r2", [
        "They will meet us outside the main entrance.",
        "He won't forget to bring the signed permission form.",
        "I think the weather will improve by the weekend.",
        "Will is followed by the base form visit.",
      ], "Our neighbours will visits us after they move in.", 1, "Will is followed by the base form visit.", "Do not add an -s ending to the verb after will."),
      question("modals-will-would-l1-r3", [
        "Will you help me carry these boxes upstairs?",
        "We will probably finish the project before Friday.",
        "The new library will be open during the school holidays.",
        "Won't is followed directly by the base verb have.",
      ], "He won't to have enough time to stop at the bank.", 2, "Won't is followed directly by the base verb have.", "The negative form won't does not take to before the main verb."),
      question("modals-will-would-l1-r4", [
        "I will bring an umbrella in case it rains later.",
        "The delivery will arrive before the office closes.",
        "Will the film start at the time printed on the ticket?",
        "Will is followed by the base form receive.",
      ], "You will receives an email when your account is ready.", 3, "Will is followed by the base form receive.", "Use the base form after will, not receives."),
      question("modals-will-would-l1-r5", [
        "She will be pleased to hear that the application was accepted.",
        "We won't leave until everyone has checked their belongings.",
        "Will is followed by the base form explain.",
        "Will your cousin stay with you during the festival?",
      ], "The guide will explains how the old bridge was built.", 4, "Will is followed by the base form explain.", "A modal verb does not take the third-person -s ending."),
      question("modals-will-would-l1-r6", [
        "The parcel will be delivered to the address on the label.",
        "Will you is followed by the base form be.",
        "I will check the figures again before I submit the report.",
        "They won't be able to join us until after lunch.",
      ], "Will you to be at the station when the visitors arrive?", 0, "Will you is followed by the base form be.", "Do not add to between will and the main verb."),
      question("modals-will-would-l1-r7", [
        "I expect the replacement part will fit this model.",
        "The children will enjoy the science museum.",
        "Will is followed by the base verb call.",
        "We won't use the side door while the floor is wet.",
      ], "Will the manager calls us when the decision is final?", 1, "Will is followed by the base verb call.", "The main verb stays in its base form after will."),
      question("modals-will-would-l1-r8", [
        "Our team will practice in the smaller hall this evening.",
        "She won't bring the original documents unless they are requested.",
        "Will is followed by the base verb stop.",
        "The mechanic will look at the engine first thing tomorrow.",
      ], "Will the train stops at the airport on its way downtown?", 2, "Will is followed by the base verb stop.", "Use stop, not stops, after will."),
      question("modals-will-would-l1-r9", [
        "The temperature will fall after the sun goes down.",
        "Will you is followed directly by wait.",
        "He will probably choose the earlier appointment.",
        "We won't make a final decision until we see the full estimate.",
      ], "Will you to wait here while I speak to the receptionist?", 3, "Will you is followed directly by wait.", "Do not use to after will."),
      question("modals-will-would-l1-r10", [
        "I will be ready by the time the taxi gets here.",
        "They will send the results to every participant next week.",
        "Will the caretaker unlock the hall before the rehearsal?",
        "Won't is followed by the base verb appear.",
      ], "The new timetable won't appears on the website until Monday.", 4, "Won't is followed by the base verb appear.", "Use the base form after won't."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Form questions and negatives with will, and use would in polite requests and hypothetical situations.",
    items: [
      question("modals-will-would-l2-r1", [
        "Would you mind closing the window before you leave?",
        "I would like to reserve a table for six at seven o'clock.",
        "Would she be willing to review the draft this afternoon?",
        "Would is followed by the base form prefer, without to.",
      ], "He would to prefer a seat near the aisle.", 1, "Would is followed by the base form prefer, without to.", "In this use, would is followed directly by the base verb prefer."),
      question("modals-will-would-l2-r2", [
        "Would you send me the file when you have a moment?",
        "The driver will wait outside until the meeting ends.",
        "Would is followed by the base form like.",
        "We would be grateful for an update by Thursday.",
      ], "She would likes to join the walking tour if there is room.", 2, "Would is followed by the base form like.", "Do not add an -s ending after would."),
      question("modals-will-would-l2-r3", [
        "Would they consider moving the appointment to next week?",
        "I would take the coastal route if the road were open.",
        "Would you mind is followed by the -ing form speaking.",
        "He would be happier in a role with more contact with people.",
      ], "Would you to mind speaking a little more slowly?", 3, "Would you mind is followed by the -ing form speaking.", "The polite request pattern is would you mind + verb-ing."),
      question("modals-will-would-l2-r4", [
        "If I had more time, I would learn another language.",
        "Would you like some tea while you wait?",
        "The team will review each application before making a decision.",
        "Would is followed by the base verb visit.",
      ], "My parents would visits the seaside every summer when I was young.", 4, "Would is followed by the base verb visit.", "Would does not take an -s ending, even with a plural subject."),
      question("modals-will-would-l2-r5", [
        "Would you mind is followed by holding.",
        "The new printer will handle larger files without slowing down.",
        "I would choose the smaller room if we only have ten guests.",
        "Would the receptionist be able to print another copy for me?",
      ], "Would you mind to hold the door while I bring in the boxes?", 0, "Would you mind is followed by holding.", "Use would you mind + verb-ing, not would you mind to + verb."),
      question("modals-will-would-l2-r6", [
        "If the shop were closer, we would walk there instead of driving.",
        "Would is followed by the base verb accept.",
        "She will contact the supplier as soon as the order is confirmed.",
        "I would be happy to explain the process to the new staff.",
      ], "Would the committee to accept a later submission date?", 1, "Would is followed by the base verb accept.", "Questions with would do not use to before the main verb."),
      question("modals-will-would-l2-r7", [
        "He would rather stay home than drive through the snow.",
        "Would you mind if I opened the window for a moment?",
        "Would is followed by the base form tell.",
        "The parcel will be held at reception until you return.",
      ], "If I knew the answer, I would tells you immediately.", 2, "Would is followed by the base form tell.", "Use the base verb after would, not tells."),
      question("modals-will-would-l2-r8", [
        "Would your colleague be available to lead the afternoon session?",
        "They will announce the route changes later this week.",
        "Would is followed directly by hire.",
        "I would appreciate it if you could confirm the booking today.",
      ], "If we had a larger budget, we would to hire another designer.", 3, "Would is followed directly by hire.", "Do not add to after would."),
      question("modals-will-would-l2-r9", [
        "Would you like me to carry that bag to the car?",
        "The museum will remain open until six during the holidays.",
        "We would rather take the train than sit in traffic.",
        "Would is followed by the base verb help.",
      ], "She would helps if she had the right equipment.", 4, "Would is followed by the base verb help.", "Use the base form after would."),
      question("modals-will-would-l2-r10", [
        "If the weather were warmer, we would eat outside.",
        "Would you mind if is followed by a subject and past simple verb.",
        "He will send the invoice as soon as the work is complete.",
        "They would be more comfortable with a little extra space.",
      ], "Would you mind if we to moved the meeting to Friday?", 0, "Would you mind if is followed by a subject and past simple verb.", "Use would you mind if + subject + past simple."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use would for reported intentions and past habits, and will for future predictions and willingness.",
    items: [
      question("modals-will-would-l3-r1", [
        "When we lived by the sea, we would walk along the beach after dinner.",
        "The manager said she would call as soon as she had an update.",
        "This time next week, I will be staying with my cousins in York.",
        "Would is followed by the base verb call.",
      ], "He said he would calls the venue to confirm the booking.", 1, "Would is followed by the base verb call.", "The verb after would stays in the base form."),
      question("modals-will-would-l3-r2", [
        "Every winter, my grandfather would make a large pot of vegetable soup.",
        "Would is followed by the base verb return, without to.",
        "The courier will be waiting at the loading bay when you arrive.",
        "Would you be able to send the updated figures before noon?",
      ], "She promised that she would to return the borrowed books on Monday.", 2, "Would is followed by the base verb return, without to.", "Do not add to after would."),
      question("modals-will-would-l3-r3", [
        "My neighbours would often invite us over during the summer.",
        "The forecast suggests that the river will rise overnight.",
        "He said he would have more information after speaking to the supplier.",
        "Would you mind if is followed by the past simple used.",
      ], "Would you mind if I will use your charger for a few minutes?", 3, "Would you mind if is followed by the past simple used.", "In this polite request, use would you mind if + past simple."),
      question("modals-will-would-l3-r4", [
        "The guide said that the group would reach the village before sunset.",
        "When I was a child, we would visit my aunt every school holiday.",
        "I think the repair will cost less than the original estimate.",
        "Would is followed by the base verb give.",
      ], "Our teacher would gives us a short quiz at the end of each week.", 4, "Would is followed by the base verb give.", "Use the base form after would, even when describing a repeated past action."),
      question("modals-will-would-l3-r5", [
        "Would you mind if is followed by the subject and past simple turned.",
        "She said she would send the receipt once the payment cleared.",
        "The train will probably be crowded because of the match.",
        "In those days, the shop would close early every Saturday.",
      ], "Would you mind if I to turned down the music while you work?", 0, "Would you mind if is followed by the subject and past simple turned.", "Do not add to before the past simple in this request pattern."),
      question("modals-will-would-l3-r6", [
        "The technician said he would check the connection before restarting the system.",
        "Would is followed by the base verb arrive.",
        "During the holidays, our family would eat breakfast on the terrace.",
        "The new bridge will reduce travel time between the two towns.",
      ], "If the roads were clear, the delivery would arrives before lunch.", 1, "Would is followed by the base verb arrive.", "Use the base form after would."),
      question("modals-will-would-l3-r7", [
        "When the old cinema was open, people would queue around the block.",
        "I expect the new timetable will make the connection easier.",
        "Would you mind is followed by the -ing form explaining.",
        "She said she would be at the office until five.",
      ], "Would you mind to explaining which document needs a signature?", 2, "Would you mind is followed by the -ing form explaining.", "Use would you mind + verb-ing."),
      question("modals-will-would-l3-r8", [
        "He said he would rather discuss the details in person.",
        "At weekends, my mother would take us to the farmers' market.",
        "The package will be sent by express post tomorrow morning.",
        "Would is followed by the base verb open.",
      ], "They thought the exhibition would opens before the school break.", 3, "Would is followed by the base verb open.", "The verb after would does not take an -s ending."),
      question("modals-will-would-l3-r9", [
        "Would you mind if the assistant joined us for the first ten minutes?",
        "The captain said the ferry would leave as soon as the fog cleared.",
        "Would is followed by the base verb grow.",
        "We believe the new route will be safer for cyclists.",
      ], "Our neighbours would grows tomatoes in the back garden every summer.", 4, "Would is followed by the base verb grow.", "Use the base form after would when describing a past habit."),
      question("modals-will-would-l3-r10", [
        "If the smaller room were free, we would hold the meeting there.",
        "Would is followed by the base verb review.",
        "Each autumn, the volunteers would collect leaves from the garden paths.",
        "Will the new schedule affect the evening classes?",
      ], "The director said the team would to review the proposal again.", 0, "Would is followed by the base verb review.", "Do not use to after would."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Distinguish hypothetical would, future will, and the perfect forms would have and will have.",
    items: [
      question("modals-will-would-l4-r1", [
        "If the shipment had left on time, it would have arrived before noon.",
        "She would have accepted the offer if the position had included remote work.",
        "By next March, the researchers will have completed the first phase.",
        "Would have is followed by the past participle noticed.",
      ], "If he had checked the figures, he would have notices the missing entry.", 1, "Would have is followed by the past participle noticed.", "Use would have + past participle in the result clause of a past unreal conditional."),
      question("modals-will-would-l4-r2", [
        "Without the extra funding, the project would not have reached this stage.",
        "By the time you arrive, we will have finished the first round of interviews.",
        "Would rather + subject is followed by the past simple told.",
        "The manager said the revised contract would be ready by Tuesday.",
      ], "I would rather you will told the committee about the delay yourself.", 2, "Would rather + subject is followed by the past simple told.", "Use would rather + subject + past simple to express a preference about another person's action."),
      question("modals-will-would-l4-r3", [
        "If the earlier train had not been cancelled, we would have reached the hotel by now.",
        "The company will have published its annual report before the shareholders' meeting.",
        "He would have kept the original receipt if he had known a refund was possible.",
        "Use the past perfect had followed in the if-clause.",
      ], "They would not have missed the turn if they would have followed the updated map.", 3, "Use the past perfect had followed in the if-clause.", "In a third conditional, use past perfect in the if-clause and would have + past participle in the result clause."),
      question("modals-will-would-l4-r4", [
        "Would you have chosen the same route if you had known about the roadworks?",
        "If I were in charge, I would postpone the launch until the tests were complete.",
        "The new bridge will have been open for a full year by the end of June.",
        "Would have is followed by the past participle written.",
      ], "She would have wrote to the landlord if the online form had not worked.", 4, "Would have is followed by the past participle written.", "Use the past participle after would have."),
      question("modals-will-would-l4-r5", [
        "If the alarm had been connected, it would have alerted the security team.",
        "He would rather wait for the written estimate than accept a verbal price.",
        "The council will have repaired the footbridge before the summer festival.",
        "Would have is followed by the past participle taken.",
      ], "I would have took the earlier flight if I had known about the strike.", 0, "Would have is followed by the past participle taken.", "Use the past participle after would have, not the simple past."),
      question("modals-will-would-l4-r6", [
        "Would the outcome have been different if the second witness had arrived sooner?",
        "Would have finished reports a future-in-the-past commitment from her perspective.",
        "If the insulation were thicker, the rooms would stay warmer in winter.",
        "By 2030, the city will have replaced most of its diesel buses.",
      ], "She promised that she would has finished the translation before the review.", 1, "Would have finished reports a future-in-the-past commitment from her perspective.", "When reporting a promise made in the past, use would for the future viewed from that past time."),
      question("modals-will-would-l4-r7", [
        "If the records had been complete, the auditor would have approved the claim.",
        "Would you rather we postponed the announcement until Monday?",
        "Will have is followed by the past participle tested.",
        "The spokesperson said the company would respond after reviewing the evidence.",
      ], "By the end of the month, the team will has tested every component.", 2, "Will have is followed by the past participle tested.", "Use will have + past participle for an action completed by a future time."),
      question("modals-will-would-l4-r8", [
        "If the pilot had seen the warning light, she would have landed immediately.",
        "I would not have agreed to the change without reading the full proposal.",
        "The archive will have digitized the remaining records by the end of next year.",
        "Would rather + subject is followed by the past simple kept.",
      ], "He would rather you will keep the draft confidential until Friday.", 3, "Would rather + subject is followed by the past simple kept.", "For a preference about another person's future action, use would rather + subject + past simple."),
      question("modals-will-would-l4-r9", [
        "Would the contract have been renewed if the tenant had requested an extension?",
        "She would have been more confident if she had practised the presentation.",
        "Will have is followed by the past participle replaced.",
        "If we had booked earlier, we would have found rooms closer to the station.",
      ], "The technician will have replace the damaged cable by tomorrow afternoon.", 4, "Will have is followed by the past participle replaced.", "Use will have + past participle for the future perfect."),
      question("modals-will-would-l4-r10", [
        "If the instructions had been clearer, fewer users would have made that mistake.",
        "By the time the audit begins, the finance team will have checked every invoice.",
        "He said he would rather take the early train than drive through the city.",
        "Use the past perfect had reserved in the if-clause.",
      ], "If they would have reserved a table, they could have avoided the queue.", 0, "Use the past perfect had reserved in the if-clause.", "In a third conditional, use past perfect in the if-clause, not would have."),
    ],
  },
];
