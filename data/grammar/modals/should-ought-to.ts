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

export const shouldOughtToMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use should and ought to to give simple advice and make recommendations.",
    items: [
      question("modals-should-ought-to-l1-r1", [
        "You should take a warm jacket; the forecast says it will get colder.",
        "We ought to leave now if we want to catch the earlier train.",
        "She should ask the librarian where the new books are kept.",
        "They ought to try the soup; it is the restaurant's specialty.",
      ], "You should to save your work before closing the program.", 0, "You should save your work before closing the program.", "Should is a modal verb, so it is followed by the base verb without to."),
      question("modals-should-ought-to-l1-r2", [
        "I ought to call my aunt this evening and thank her for the parcel.",
        "He should check the address before sending the application.",
        "The children should wear helmets when they ride their bicycles.",
        "You ought to brings a bottle of water for the walk.",
      ], "You ought to bring a bottle of water for the walk.", 1, "Ought to is followed by the base form bring.", "After ought to, use the base form of the verb, not brings."),
      question("modals-should-ought-to-l1-r3", [
        "Should we book a table before we invite the whole group?",
        "You ought to read the instructions before assembling the shelf.",
        "Mina should gets some rest after working a double shift.",
        "The museum should be quieter early on a weekday morning.",
      ], "Mina should get some rest after working a double shift.", 2, "Should is followed by the base verb get.", "A modal verb does not take the third-person -s ending."),
      question("modals-should-ought-to-l1-r4", [
        "The driver ought to slow down near the school crossing.",
        "You should keep the receipt until the return period has ended.",
        "I think we should speak to the caretaker about the broken lock.",
        "You ought not forget to water the plants while I am away.",
      ], "You ought not to forget to water the plants while I am away.", 3, "You ought not to forget to water the plants while I am away.", "The negative form is ought not to + base verb."),
      question("modals-should-ought-to-l1-r5", [
        "Should I bring anything for the picnic tomorrow?",
        "We ought to check whether the pharmacy is still open.",
        "You should to tell the receptionist that your appointment has changed.",
        "He should talk to his tutor if he is unsure about the assignment.",
      ], "You should tell the receptionist that your appointment has changed.", 4, "Should is followed directly by the base verb tell.", "Do not add to after should."),
      question("modals-should-ought-to-l1-r6", [
        "You ought to wear comfortable shoes for the walking tour.",
        "The team should practise the new routine before the competition.",
        "Should the parcel arrive today, please put it in the hallway.",
        "We ought to checks the train times before leaving home.",
      ], "We ought to check the train times before leaving home.", 0, "Ought to is followed by the base verb check.", "Use the base form after ought to, without an -s ending."),
      question("modals-should-ought-to-l1-r7", [
        "The café should have a quieter table near the back.",
        "You should not leave your bicycle across the entrance.",
        "They ought to ask for directions before taking the mountain path.",
        "Should he wears a tie to the interview?",
      ], "Should he wear a tie to the interview?", 1, "In a question, should is followed by the subject and base verb.", "The modal should does not take -s, even with he."),
      question("modals-should-ought-to-l1-r8", [
        "I should send the thank-you note before the weekend.",
        "You ought to bring a reusable bag to the market.",
        "Should we waits here until the guide returns?",
        "She ought to keep a copy of the signed agreement.",
      ], "Should we wait here until the guide returns?", 2, "Should we is followed by the base verb wait.", "After should, use the base form wait, not waits."),
      question("modals-should-ought-to-l1-r9", [
        "The parcel should arrive before the end of the week.",
        "You ought to asks the manager about the updated schedule.",
        "We should take the coastal road if the weather stays clear.",
        "Should I leave the spare key with the neighbour?",
      ], "You ought to ask the manager about the updated schedule.", 3, "Ought to is followed by the base verb ask.", "Use the base form after ought to."),
      question("modals-should-ought-to-l1-r10", [
        "You should keep the medicine in a cool, dry place.",
        "He ought to speak with the course adviser before choosing a module.",
        "Should the guests removes their shoes at the door?",
        "We should arrive a little early to find a parking space.",
      ], "Should the guests remove their shoes at the door?", 4, "Should is followed by the subject and base verb remove.", "In questions with should, the main verb stays in its base form."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Form negatives and questions correctly, and choose should or ought to for advice.",
    items: [
      question("modals-should-ought-to-l2-r1", [
        "You shouldn't leave the windows open while the heating is on.",
        "The committee ought to publish the results by the end of the month.",
        "Should I bring my own laptop to the workshop?",
        "He should speak to his supervisor before changing the project plan.",
      ], "Should I to bring my own laptop to the workshop?", 1, "Should I bring my own laptop to the workshop?", "Should forms a question directly; do not add to before the main verb."),
      question("modals-should-ought-to-l2-r2", [
        "The notice says visitors ought not to enter the construction area.",
        "You should not shares the access code outside the team.",
        "We should ask the hotel whether breakfast is included.",
        "Should the parcel be delivered to reception or to my office?",
      ], "You should not share the access code outside the team.", 2, "Should not is followed by the base verb share.", "The negative should not does not change the main verb."),
      question("modals-should-ought-to-l2-r3", [
        "You ought to keep the original packaging until the device works properly.",
        "Should the new employees attend the safety briefing on Monday?",
        "I shouldn't to make a decision before reading the full report.",
        "The driver should check the tyre pressure before a long journey.",
      ], "I shouldn't make a decision before reading the full report.", 3, "Shouldn't is followed by the base verb make, without to.", "Shouldn't already contains the modal; do not add to before the main verb."),
      question("modals-should-ought-to-l2-r4", [
        "We ought to ask for written confirmation of the new delivery date.",
        "She shouldn't ignore the warning light on the dashboard.",
        "Should he contact the supplier directly, or should I do it?",
        "You should to label each box before moving it into storage.",
      ], "You should label each box before moving it into storage.", 4, "Should is followed directly by label.", "Do not use to after should."),
      question("modals-should-ought-to-l2-r5", [
        "The students ought to review their notes before the practical exam.",
        "Should we reserve two seats in case the others join us?",
        "He shouldn't leave his passport in the checked luggage.",
        "Your sister should speaks to the landlord about the leak.",
      ], "Your sister should speak to the landlord about the leak.", 0, "Should is followed by the base verb speak.", "Modal verbs do not take the third-person -s ending."),
      question("modals-should-ought-to-l2-r6", [
        "You ought not to use that lift until the inspection is complete.",
        "Should I to attach the receipt to the reimbursement form?",
        "The team should consider a later start time for the event.",
        "We shouldn't assume that the road will be open after the storm.",
      ], "Should I attach the receipt to the reimbursement form?", 1, "Should I is followed by the base verb attach.", "Questions with should do not use to before the main verb."),
      question("modals-should-ought-to-l2-r7", [
        "The report ought to include the dates of all three inspections.",
        "You shouldn't to store cleaning products beside the food supplies.",
        "Should we ask the caretaker to reset the alarm?",
        "I should probably check the return policy before opening the package.",
      ], "You shouldn't store cleaning products beside the food supplies.", 2, "Shouldn't is followed directly by store.", "The negative modal shouldn't is followed by a base verb without to."),
      question("modals-should-ought-to-l2-r8", [
        "Should the witnesses sign each page of the statement?",
        "He ought to explain the delay to the people waiting outside.",
        "You should not to block the fire exit with those boxes.",
        "We ought to check the measurements before ordering the curtains.",
      ], "You should not block the fire exit with those boxes.", 3, "Should not is followed by the base verb block.", "Do not insert to between should not and the main verb."),
      question("modals-should-ought-to-l2-r9", [
        "I shouldn't promise a delivery date until the supplier confirms it.",
        "Should the guests wait in the lobby while the room is prepared?",
        "The council ought to repair the pavement near the bus stop.",
        "Your team ought to prepares a backup plan for the launch.",
      ], "Your team ought to prepare a backup plan for the launch.", 4, "Ought to is followed by the base verb prepare.", "Use the base form after ought to."),
      question("modals-should-ought-to-l2-r10", [
        "The receptionist should tell us when the meeting room is ready.",
        "You ought not to leave personal items in the shared kitchen.",
        "Should I sends the signed copy by email as well?",
        "They shouldn't rely on a single estimate for the renovation.",
      ], "Should I send the signed copy by email as well?", 0, "Should I is followed by the base verb send.", "The main verb remains in its base form after should."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use should and ought to for expectations, recommendations, and criticism of past actions.",
    items: [
      question("modals-should-ought-to-l3-r1", [
        "The bus should be here in a few minutes if the timetable is accurate.",
        "You ought to have checked the measurements before cutting the wood.",
        "The package should have arrived by now, given that it was sent yesterday.",
        "The new software should make the monthly report easier to prepare.",
      ], "The package should has arrived by now, given that it was sent yesterday.", 1, "The package should have arrived by now, given that it was sent yesterday.", "For an expectation, use should have + past participle; should does not change to has."),
      question("modals-should-ought-to-l3-r2", [
        "I should have brought the signed form; the office needs the original.",
        "You ought to have called ahead before visiting the warehouse.",
        "She shouldn't have spoke to the client before checking the figures.",
        "The train should reach the terminal shortly after noon.",
      ], "She shouldn't have spoken to the client before checking the figures.", 2, "Shouldn't have is followed by the past participle spoken.", "Use should/shouldn't have + past participle to comment on a past action."),
      question("modals-should-ought-to-l3-r3", [
        "The parcel ought to have been delivered before the weekend.",
        "They should have reserved a larger room for the training session.",
        "We should be able to finish the repairs before the shop opens.",
        "He ought have told the team that he would be away today.",
      ], "He ought to have told the team that he would be away today.", 3, "The perfect form is ought to have + past participle.", "Ought keeps to before have in the perfect form."),
      question("modals-should-ought-to-l3-r4", [
        "You shouldn't have left the documents in an unlocked car.",
        "The new timetable should reduce the number of missed connections.",
        "The guests ought to have received a confirmation email by now.",
        "Shouldn't we have brought the original contract to the appointment?",
      ], "The guests ought have received a confirmation email by now.", 4, "The guests ought to have received a confirmation email by now.", "Use ought to have, not ought have, for a past expectation."),
      question("modals-should-ought-to-l3-r5", [
        "The parcel should have reached the depot before the evening shift.",
        "You ought to have informed the caretaker that the tap was leaking.",
        "The manager shouldn't have approved the figures without checking them.",
        "We should have took the earlier train to avoid the delays.",
      ], "We should have taken the earlier train to avoid the delays.", 0, "Should have is followed by the past participle taken.", "Use the past participle after should have."),
      question("modals-should-ought-to-l3-r6", [
        "Should the replacement parts arrive today, we can finish the repair tomorrow.",
        "She ought to have knew about the schedule change before booking her flight.",
        "You should have asked for a receipt when you paid in cash.",
        "Their estimate should be ready once the inspection is complete.",
      ], "She ought to have known about the schedule change before booking her flight.", 1, "Ought to have is followed by the past participle known.", "Use the past participle after ought to have."),
      question("modals-should-ought-to-l3-r7", [
        "I ought to have saved a copy before updating the application.",
        "Should we have notified the neighbours before the builders arrived?",
        "The replacement card should arrive within five working days.",
        "You shouldn't have wrote your password on the back of the card.",
      ], "You shouldn't have written your password on the back of the card.", 2, "Shouldn't have is followed by the past participle written.", "Use the past participle after shouldn't have."),
      question("modals-should-ought-to-l3-r8", [
        "The conference ought to finish before the last train leaves.",
        "They should have sent the revised schedule to every participant.",
        "We ought to have checked whether the venue had step-free access.",
        "The new printer should be compatible with both operating systems.",
      ], "They should have send the revised schedule to every participant.", 3, "They should have sent the revised schedule to every participant.", "Should have is followed by the past participle sent."),
      question("modals-should-ought-to-l3-r9", [
        "You ought to have kept the warranty card with the receipt.",
        "Should the caretaker lock the side gate after the event?",
        "The figures should match once the latest payments are included.",
        "He should have went directly to the information desk.",
      ], "He should have gone directly to the information desk.", 4, "Should have is followed by the past participle gone.", "Use gone, the past participle of go, after should have."),
      question("modals-should-ought-to-l3-r10", [
        "We shouldn't have booked the outdoor venue before checking the forecast.",
        "The replacement key should arrive by the end of the day.",
        "You ought to have read the contract's cancellation terms more carefully.",
        "Should I have bring the original documents to the interview?",
      ], "Should I have brought the original documents to the interview?", 0, "Should I have is followed by the past participle brought.", "Use the past participle after should have."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Distinguish advice, expectation, obligation, and counterfactual criticism with should and ought to.",
    items: [
      question("modals-should-ought-to-l4-r1", [
        "The figures should have been checked before the report was circulated.",
        "You ought not to have shared the draft while the review was still in progress.",
        "The parcel should have arrived yesterday, so I will contact the courier.",
        "They should have knew that the northern entrance was closed for repairs.",
      ], "They should have known that the northern entrance was closed for repairs.", 1, "Should have is followed by the past participle known.", "Use the past participle after should have, including in a deduction about what someone knew."),
      question("modals-should-ought-to-l4-r2", [
        "You should have told the coordinator that the figures were provisional.",
        "The new system ought to reduce the time needed to process applications.",
        "Should we have been given a copy of the revised safety procedure?",
        "The technician ought to have went through the checklist before restarting the unit.",
      ], "The technician ought to have gone through the checklist before restarting the unit.", 2, "Ought to have is followed by the past participle gone.", "The perfect form is ought to have + past participle."),
      question("modals-should-ought-to-l4-r3", [
        "The letter should have been forwarded to the department handling appeals.",
        "She shouldn't have assumed that the meeting was optional.",
        "Should the figures have been updated before the board received the report?",
        "We ought to have chose a venue closer to the station.",
      ], "We ought to have chosen a venue closer to the station.", 3, "Ought to have is followed by the past participle chosen.", "Use the past participle after ought to have."),
      question("modals-should-ought-to-l4-r4", [
        "You should have been told about the change before travelling here.",
        "The replacement part should fit, provided the model number is correct.",
        "Ought we to have contacted the insurer before arranging the repair?",
        "I shouldn't have took the shortcut without checking the road conditions.",
      ], "I shouldn't have taken the shortcut without checking the road conditions.", 4, "Shouldn't have is followed by the past participle taken.", "Use the past participle after shouldn't have."),
      question("modals-should-ought-to-l4-r5", [
        "The application should have been reviewed before the deadline passed.",
        "You ought to have checked whether the old permit was still valid.",
        "They shouldn't have been asked to pay twice for the same service.",
        "The courier should has delivered the package by now.",
      ], "The courier should have delivered the package by now.", 0, "Should is followed by have, not has, in this expectation.", "Use should have + past participle to express an expected result."),
      question("modals-should-ought-to-l4-r6", [
        "Should the witness have signed the statement before the officer arrived?",
        "You ought not to have left the samples outside the temperature-controlled room.",
        "We should have been more precise when describing the fault to the engineer.",
        "The invoices ought to has been sent to the accounts department last week.",
      ], "The invoices ought to have been sent to the accounts department last week.", 1, "Ought to have is followed by been in the passive perfect form.", "Use ought to have been + past participle for a past expectation or criticism."),
      question("modals-should-ought-to-l4-r7", [
        "The result should be available once the laboratory completes its analysis.",
        "She ought to have brought the signed consent form to the appointment.",
        "Should the shipment have arrived by Friday, the team can begin assembly.",
        "You should have submit the claim before the policy expired.",
      ], "You should have submitted the claim before the policy expired.", 2, "Should have is followed by the past participle submitted.", "Use should have + past participle to criticize or regret a past action."),
      question("modals-should-ought-to-l4-r8", [
        "The report should have been sent to the entire committee, not just the chair.",
        "You ought to have warned the neighbours before arranging the late delivery.",
        "Should this cable have been connected to the port marked 'input'?",
        "He ought not have left the original documents in the taxi.",
      ], "He ought not to have left the original documents in the taxi.", 3, "The negative perfect form is ought not to have + past participle.", "Keep to in ought not to have."),
      question("modals-should-ought-to-l4-r9", [
        "They should have been informed that the entrance was temporarily closed.",
        "The revised estimate ought to include the cost of removing the old wiring.",
        "Should I submit the form again if the first copy was received?",
        "We shouldn't have agreed to the change before reading the full terms.",
      ], "Should I submitted the form again if the first copy was received?", 4, "Should I submit the form again if the first copy was received?", "After should, use the base form submit, not the past tense submitted."),
      question("modals-should-ought-to-l4-r10", [
        "The records should have been backed up before the server was replaced.",
        "You ought to have asked for clarification before signing the amendment.",
        "The train ought to reach the junction before the connecting service departs.",
        "Should the committee has approved the proposal before the funds were released?",
      ], "Should the committee have approved the proposal before the funds were released?", 0, "Should is followed by the subject and base form have.", "In a question with should, use should + subject + base verb."),
    ],
  },
];
