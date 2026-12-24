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

export const modalPerfectsMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Form must have, might have, and should have with a past participle.",
    items: [
      question("modals-modal-perfects-l1-r1", [
        "She must have left her umbrella on the train.",
        "They might have taken the earlier bus.",
        "You should have checked the address before setting off.",
        "He must have forgotten to lock the back door.",
      ], "He must has forgotten to lock the back door.", 0, "He must have forgotten to lock the back door.", "Must have is followed by the past participle forgotten. Use must have + past participle to make a deduction about the past."),
      question("modals-modal-perfects-l1-r2", [
        "The parcel may have arrived while we were out.",
        "I should have brought a warmer coat for the evening.",
        "The children could have seen the fireworks from the hill.",
        "We might have taken the wrong road after the bridge.",
      ], "We might have took the wrong road after the bridge.", 1, "We might have taken the wrong road after the bridge.", "Might have is followed by the past participle taken. Use the past participle after might have."),
      question("modals-modal-perfects-l1-r3", [
        "He might have left his notebook in the classroom.",
        "You must have gone to the wrong entrance; this door is for staff.",
        "They should have booked their seats before the show sold out.",
        "The lights could have been switched off by the caretaker.",
      ], "You must have to the wrong entrance; this door is for staff.", 2, "You must have gone to the wrong entrance; this door is for staff.", "Must have is followed by the past participle gone. Use a past participle after must have, not an infinitive phrase."),
      question("modals-modal-perfects-l1-r4", [
        "The manager should have called before changing the appointment.",
        "It may have snowed overnight; the garden path is covered.",
        "She could have missed the last bus by only a few minutes.",
        "They might have left the documents at reception.",
      ], "They might has left the documents at reception.", 3, "They might have left the documents at reception.", "Might have is followed by the past participle left. Use might have + past participle; do not use has after might."),
      question("modals-modal-perfects-l1-r5", [
        "The keys must have fallen behind the desk.",
        "We might have heard the announcement from the platform.",
        "He should have written down the new access code.",
        "The guests could have arrived before the rain started.",
      ], "He should have wrote down the new access code.", 4, "He should have written down the new access code.", "Should have is followed by the past participle written. Use the past participle after should have."),
      question("modals-modal-perfects-l1-r6", [
        "You could have asked the receptionist for directions.",
        "Maya should have read the instructions more carefully.",
        "The driver may have taken a different route to avoid traffic.",
        "They must have been tired after the overnight journey.",
      ], "Maya should have to the instructions more carefully.", 0, "Maya should have read the instructions more carefully.", "Should have is followed by the past participle read. Use should have + past participle to comment on a past action."),
      question("modals-modal-perfects-l1-r7", [
        "The email might have gone to your junk folder.",
        "I must have left my phone in the meeting room.",
        "She could have chosen a different colour for the curtains.",
        "You should have saved a copy before closing the file.",
      ], "She could have chose a different colour for the curtains.", 1, "She could have chosen a different colour for the curtains.", "Could have is followed by the past participle chosen. Use the past participle, not the simple past, after could have."),
      question("modals-modal-perfects-l1-r8", [
        "They may have forgotten to attach the final page.",
        "The train must have been delayed by the signal failure.",
        "We should have checked the weather before booking the picnic.",
        "He might have seen the notice on the front door.",
      ], "He might have saw the notice on the front door.", 2, "He might have seen the notice on the front door.", "Might have is followed by the past participle seen. Use the past participle seen after might have."),
      question("modals-modal-perfects-l1-r9", [
        "The caretaker could have locked the side gate already.",
        "She should have taken the earlier train to avoid the crowds.",
        "You must have misunderstood the time on the invitation.",
        "They might have been waiting in the wrong lobby.",
      ], "She should have took the earlier train to avoid the crowds.", 3, "She should have taken the earlier train to avoid the crowds.", "Should have is followed by the past participle taken. Use the past participle taken after should have."),
      question("modals-modal-perfects-l1-r10", [
        "He may have put the spare key in the kitchen drawer.",
        "The road could have been blocked by fallen branches.",
        "We must have missed the turning near the old station.",
        "I should have spoken to the organiser before leaving.",
      ], "I should have spoke to the organiser before leaving.", 4, "I should have spoken to the organiser before leaving.", "Should have is followed by the past participle spoken. Use spoken, the past participle of speak, after should have."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Distinguish deductions, possibilities, and criticism about past actions.",
    items: [
      question("modals-modal-perfects-l2-r1", [
        "The office must have closed early because all the lights are off.",
        "She might have gone to the wrong room when she followed the old signs.",
        "You should have told the team that the schedule had changed.",
        "They may have been given an outdated copy of the map.",
      ], "She might have to the wrong room when she followed the old signs.", 1, "She might have gone to the wrong room when she followed the old signs.", "Might have is followed by the past participle gone. Use the past participle after might have."),
      question("modals-modal-perfects-l2-r2", [
        "He can't find his badge; he must have left it at home.",
        "We could have missed the message because the inbox was full.",
        "The parcel should have arrived by now if it was sent yesterday.",
        "The contractor may have misunderstood the dimensions in the plan.",
      ], "The contractor may has misunderstood the dimensions in the plan.", 2, "The contractor may have misunderstood the dimensions in the plan.", "May have is followed by the past participle misunderstood. Use may have + past participle for a past possibility."),
      question("modals-modal-perfects-l2-r3", [
        "The screen might have been damaged during the move.",
        "I should have kept the receipt before leaving the shop.",
        "They must have taken the wrong folder from the cabinet.",
        "You could have called me when the delivery did not arrive.",
      ], "I should have to the receipt before leaving the shop.", 3, "I should have kept the receipt before leaving the shop.", "Should have is followed by the past participle kept. Use a past participle after should have."),
      question("modals-modal-perfects-l2-r4", [
        "The light is still on, so someone must have been working upstairs.",
        "She could have forgotten to include the attachment in her email.",
        "You might have chosen a quieter place for the meeting.",
        "They should have gone over the final figures before submitting them.",
      ], "They should have went over the final figures before submitting them.", 4, "They should have gone over the final figures before submitting them.", "Should have is followed by the past participle gone. Use gone, not went, after should have."),
      question("modals-modal-perfects-l2-r5", [
        "The guard must have seen someone near the loading bay.",
        "We should have brought the signed form to the appointment.",
        "The printer might have run out of paper during the job.",
        "She could have sent the file to the wrong address.",
      ], "The guard must has seen someone near the loading bay.", 0, "The guard must have seen someone near the loading bay.", "Must have is followed by the past participle seen. Use have, not has, after the modal must."),
      question("modals-modal-perfects-l2-r6", [
        "The neighbours may have heard the alarm during the night.",
        "He shouldn't have left the tools outside in the rain.",
        "I might have left the receipt inside the shopping bag.",
        "The driver could have been waiting at the other entrance.",
      ], "He shouldn't has left the tools outside in the rain.", 1, "He shouldn't have left the tools outside in the rain.", "Shouldn't have is followed by the past participle left. Use shouldn't have + past participle to criticise a past action."),
      question("modals-modal-perfects-l2-r7", [
        "They must have forgotten to switch off the projector.",
        "You could have asked for a written confirmation of the change.",
        "The missing parcel may have been delivered to the next building.",
        "She should have checked that the gate was locked.",
      ], "They must have forgot to switch off the projector.", 2, "They must have forgotten to switch off the projector.", "Must have is followed by the past participle forgotten. Use the past participle after must have."),
      question("modals-modal-perfects-l2-r8", [
        "He might have been delayed by the roadworks near the bridge.",
        "The company should have informed the residents about the noise.",
        "We may have to take a later train if this one is cancelled.",
        "She could have left her notebook in the classroom.",
      ], "She could has left her notebook in the classroom.", 3, "She could have left her notebook in the classroom.", "Could have is followed by the past participle left. Use have, not has, after could."),
      question("modals-modal-perfects-l2-r9", [
        "The answer must have been in the final paragraph.",
        "You should have told the receptionist that your name was misspelled.",
        "The guests could have taken the earlier shuttle to the hotel.",
        "He may have left his wallet in the taxi.",
      ], "He may have lefts his wallet in the taxi.", 4, "He may have left his wallet in the taxi.", "May have is followed by the past participle left. Do not add an -s ending to the past participle."),
      question("modals-modal-perfects-l2-r10", [
        "The message might have arrived while we were away.",
        "She must have gone to the wrong platform; her train is leaving now.",
        "I could have helped if I had known you were moving.",
        "They should have finished the repairs before reopening the hall.",
      ], "She must have to the wrong platform; her train is leaving now.", 0, "She must have gone to the wrong platform; her train is leaving now.", "Must have is followed by the past participle gone. Use a past participle after must have."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use modal perfects for stronger deductions, missed possibilities, and past criticism.",
    items: [
      question("modals-modal-perfects-l3-r1", [
        "The report must have been altered after it was approved.",
        "She should have read the conditions before signing the agreement.",
        "The witness could have seen the vehicle from the upstairs window.",
        "They might have drawn the wrong conclusion from the first test.",
      ], "They might have to the wrong conclusion from the first test.", 1, "They might have drawn the wrong conclusion from the first test.", "Might have is followed by the past participle drawn. Use the past participle after might have."),
      question("modals-modal-perfects-l3-r2", [
        "He may have forgotten that the office moved to a new building.",
        "The technician could have damaged the cable while moving the unit.",
        "We shouldn't have made a final decision without checking the contract.",
        "The visitors must have seen the warning sign near the entrance.",
      ], "The visitors must have saw the warning sign near the entrance.", 2, "The visitors must have seen the warning sign near the entrance.", "Must have is followed by the past participle seen. Use the past participle after must have."),
      question("modals-modal-perfects-l3-r3", [
        "The lights are off; the caretaker must have locked the building.",
        "They might have chosen the wrong file from the shared folder.",
        "You could have warned me that the car park was full.",
        "I should have asked whether the deposit was refundable.",
      ], "I should has asked whether the deposit was refundable.", 3, "I should have asked whether the deposit was refundable.", "Should have is followed by the past participle asked. Use should have + past participle for advice or criticism about a past action."),
      question("modals-modal-perfects-l3-r4", [
        "The package may have been opened before it reached our office.",
        "You must have misread the date because the event is next week.",
        "We could have avoided the delay by taking the northern road.",
        "She might have forgotten to attach the final version of the report.",
      ], "She might have forgot to attach the final version of the report.", 4, "She might have forgotten to attach the final version of the report.", "Might have is followed by the past participle forgotten. Use the past participle after might have."),
      question("modals-modal-perfects-l3-r5", [
        "He might have left the access card in the meeting room.",
        "They should have been told about the change before they travelled.",
        "A technician must have switched off the alarm during the repair.",
        "The bus could have stopped at the temporary platform instead.",
      ], "He might has left the access card in the meeting room.", 0, "He might have left the access card in the meeting room.", "Might have is followed by the past participle left. After might, use have, not has, in the modal perfect."),
      question("modals-modal-perfects-l3-r6", [
        "The clerk may have sent the invoice to the wrong department.",
        "You should have read the warning on the side of the machine.",
        "The storm could have damaged the roof above the entrance.",
        "She must have been waiting for us at the east gate.",
      ], "You should have to the warning on the side of the machine.", 1, "You should have read the warning on the side of the machine.", "Should have is followed by the past participle read. Use the past participle after should have."),
      question("modals-modal-perfects-l3-r7", [
        "The keys could have fallen between the seats in the car.",
        "She must have left before the final announcement.",
        "He might have taken the only copy of the schedule home.",
        "I should have checked the opening hours before making the trip.",
      ], "He might have took the only copy of the schedule home.", 2, "He might have taken the only copy of the schedule home.", "Might have is followed by the past participle taken. Use the past participle after might have."),
      question("modals-modal-perfects-l3-r8", [
        "The delay may have resulted from a problem with the signal.",
        "You could have asked the supervisor to approve the change.",
        "She shouldn't have left the medicine where a child could reach it.",
        "They must have misunderstood the directions to the venue.",
      ], "They must has misunderstood the directions to the venue.", 3, "They must have misunderstood the directions to the venue.", "Must have is followed by the past participle misunderstood. Use have, not has, after must."),
      question("modals-modal-perfects-l3-r9", [
        "The manager must have been given the wrong figures.",
        "We should have booked a larger room for the training session.",
        "I may have put the signed copy in the top drawer.",
        "The guests could have come through the garden entrance.",
      ], "The guests could have came through the garden entrance.", 4, "The guests could have come through the garden entrance.", "Could have is followed by the past participle come. Use come, not came, after could have."),
      question("modals-modal-perfects-l3-r10", [
        "He could have been injured if he had fallen from that height.",
        "The office should have received the documents by yesterday afternoon.",
        "They might have to bring the original certificates to the interview.",
        "We must have left the spare key somewhere near the front desk.",
      ], "We must have lefts the spare key somewhere near the front desk.", 0, "We must have left the spare key somewhere near the front desk.", "Must have is followed by the past participle left. Do not add an -s ending to the past participle after must have."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Distinguish past deductions from missed obligations and use modal perfects in passive forms.",
    items: [
      question("modals-modal-perfects-l4-r1", [
        "The files must have been deleted during the overnight update.",
        "She should have notified the landlord before arranging the repair.",
        "The missing witness might have been interviewed earlier that day.",
        "They can't have gone through the main entrance; it was locked.",
      ], "They can't have went through the main entrance; it was locked.", 1, "They can't have gone through the main entrance; it was locked.", "Can't have is followed by the past participle gone. Use can't have + past participle for a negative deduction about the past."),
      question("modals-modal-perfects-l4-r2", [
        "You shouldn't have shared the draft before the review was complete.",
        "The parcel may have been left with a neighbour in the next building.",
        "The caretaker must have checked every window before setting the alarm.",
        "He might have known that the venue had changed, but he did not tell us.",
      ], "He might have knew that the venue had changed, but he did not tell us.", 2, "He might have known that the venue had changed, but he did not tell us.", "Might have is followed by the past participle known. Use the past participle known after might have."),
      question("modals-modal-perfects-l4-r3", [
        "The application should have been reviewed before the deadline passed.",
        "She could have misunderstood the instructions because the wording was unclear.",
        "They must have reached the station before the last train departed.",
        "We might have had to send the documents by registered post.",
      ], "We might have to sent the documents by registered post.", 3, "We might have had to send the documents by registered post.", "Use might have had to + base verb to express a possible past necessity. For a possible past obligation, use might have had to, not might have to + past form."),
      question("modals-modal-perfects-l4-r4", [
        "The warning should have been displayed beside the emergency exit.",
        "He must have forgotten that the appointment was moved to Thursday.",
        "The records could have been damaged when the pipe burst.",
        "You should have gone to the help desk as soon as the screen froze.",
      ], "You should have went to the help desk as soon as the screen froze.", 4, "You should have gone to the help desk as soon as the screen froze.", "Should have is followed by the past participle gone. Use gone, not went, after should have."),
      question("modals-modal-perfects-l4-r5", [
        "The receptionist must have been told about the change in advance.",
        "They could have reached a different result with a larger sample.",
        "I should have kept the original receipt in a safe place.",
        "The visitor may have been asked to wait in the next room.",
      ], "The receptionist must has been told about the change in advance.", 0, "The receptionist must have been told about the change in advance.", "Must have is followed by been in this passive perfect form. Use must have been + past participle for a strong deduction about a past event."),
      question("modals-modal-perfects-l4-r6", [
        "You might have had to ask for permission before entering the archive.",
        "The committee should have considered the safety concerns more carefully.",
        "The equipment may have been damaged during transport.",
        "They can't have received the notice; the address was incomplete.",
      ], "You might have to asked for permission before entering the archive.", 1, "You might have had to ask for permission before entering the archive.", "Use might have had to + base verb for a possible past obligation. A past possibility of necessity takes might have had to, not might have to + past form."),
      question("modals-modal-perfects-l4-r7", [
        "The contractor may have underestimated the time needed for the work.",
        "She should have been given a copy of the revised policy.",
        "They must have taken the wrong set of keys from the front desk.",
        "The message could have been sent automatically by the booking system.",
      ], "They must have took the wrong set of keys from the front desk.", 2, "They must have taken the wrong set of keys from the front desk.", "Must have is followed by the past participle taken. Use the past participle after must have."),
      question("modals-modal-perfects-l4-r8", [
        "The invoice could have been paid twice because the first receipt was missing.",
        "He shouldn't have to sign the second copy; it is for our files.",
        "The team might have overlooked a detail in the final safety check.",
        "The witness can't have been present when the alarm was disabled.",
      ], "The witness can't have be present when the alarm was disabled.", 3, "The witness can't have been present when the alarm was disabled.", "Can't have is followed by been before an adjective or noun phrase. Use can't have been for a negative deduction about a past state."),
      question("modals-modal-perfects-l4-r9", [
        "The customer should have been informed that the fee was non-refundable.",
        "The supervisor may have approved the request before leaving the office.",
        "He could have taken the wrong folder because the labels were similar.",
        "The team must have worked late to finish the installation.",
      ], "He could have took the wrong folder because the labels were similar.", 4, "He could have taken the wrong folder because the labels were similar.", "Could have is followed by the past participle taken. Use the past participle after could have."),
      question("modals-modal-perfects-l4-r10", [
        "The broken seal must have been noticed during the inspection.",
        "I might have misplaced the key while carrying the boxes upstairs.",
        "We should have informed the guests that the entrance was closed.",
        "She may have been given the wrong collection time by mistake.",
      ], "She may has been given the wrong collection time by mistake.", 0, "She may have been given the wrong collection time by mistake.", "May have is followed by been in this passive perfect form. Use may have been + past participle for a possible past event."),
    ],
  },
];
