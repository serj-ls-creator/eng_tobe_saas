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

export const permissionRequestsOffersMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use can and could to ask for permission, make requests, and offer help.",
    items: [
      question("modals-permission-requests-offers-l1-r1", [
        "Can I borrow your dictionary for a few minutes?",
        "Could you open the window, please?",
        "Can I help you carry those bags?",
        "Could she use the meeting room this afternoon?",
      ], "Could she to use the meeting room this afternoon?", 0, "Could she use the meeting room this afternoon?", "Could is followed by the base verb use, without to. A modal verb is followed directly by the base form of the main verb."),
      question("modals-permission-requests-offers-l1-r2", [
        "Could you speak a little more slowly, please?",
        "Can we sit here while we wait for the guide?",
        "May I leave my coat behind the counter?",
        "Can you show me where the nearest bus stop is?",
      ], "Can you to show me where the nearest bus stop is?", 1, "Can you show me where the nearest bus stop is?", "Can is followed directly by the base verb show. Do not add to after can in a request."),
      question("modals-permission-requests-offers-l1-r3", [
        "Could I use your phone to call the office?",
        "Can you help me move this chair closer to the desk?",
        "May we come in now, or should we wait outside?",
        "Can your colleague bring another copy of the form?",
      ], "Can your colleague brings another copy of the form?", 2, "Can your colleague bring another copy of the form?", "Can is followed by the base verb bring. The verb after can does not take an -s ending."),
      question("modals-permission-requests-offers-l1-r4", [
        "Can I take one of these leaflets for my class?",
        "Could you wait here while I speak to the receptionist?",
        "Shall I carry that box to the storeroom for you?",
        "Could you tell me when the next tour begins?",
      ], "Could you tells me when the next tour begins?", 3, "Could you tell me when the next tour begins?", "Could is followed by the base verb tell. Use the base form after could, even in a polite request."),
      question("modals-permission-requests-offers-l1-r5", [
        "May I ask you a question about the schedule?",
        "Can I get you a glass of water?",
        "Could he borrow a charger until the end of the day?",
        "Would you close the door when you leave, please?",
      ], "Could he to borrow a charger until the end of the day?", 4, "Could he borrow a charger until the end of the day?", "Could is followed by the base verb borrow. Do not use to after could."),
      question("modals-permission-requests-offers-l1-r6", [
        "Could you check whether the room is available?",
        "Can I leave my bicycle in the courtyard overnight?",
        "May we use the side entrance during the repairs?",
        "Would you like me to print a copy for you?",
      ], "Could you to check whether the room is available?", 0, "Could you check whether the room is available?", "Could you is followed directly by check. A modal request does not use to before the main verb."),
      question("modals-permission-requests-offers-l1-r7", [
        "Would you like some tea while you wait?",
        "Can she join us for the afternoon session?",
        "Could I speak to the person in charge, please?",
        "Shall we bring the chairs in before it rains?",
      ], "Can she to join us for the afternoon session?", 1, "Can she join us for the afternoon session?", "Can is followed by the base verb join. Use the base form after can, without to."),
      question("modals-permission-requests-offers-l1-r8", [
        "May I sit near the door in case I need to leave early?",
        "Could you pass me the folder on the end of the table?",
        "Can we use this printer for a single page?",
        "Would you like me to show you the way to the station?",
      ], "Can we to use this printer for a single page?", 2, "Can we use this printer for a single page?", "Can is followed by the base verb use. Do not put to between can and the main verb."),
      question("modals-permission-requests-offers-l1-r9", [
        "Could you hold the lift while I bring in the equipment?",
        "Shall I make a fresh pot of coffee for the visitors?",
        "Can I take a photograph of the noticeboard?",
        "May we leave our bags at reception until check-in?",
      ], "Can I to take a photograph of the noticeboard?", 3, "Can I take a photograph of the noticeboard?", "Can I is followed directly by take. Use the base verb after can; do not add to."),
      question("modals-permission-requests-offers-l1-r10", [
        "Would you like another copy of the programme?",
        "Can you help me find the correct platform?",
        "Could we wait in the lobby until the rain stops?",
        "May he leave the meeting early today?",
      ], "May he to leave the meeting early today?", 4, "May he leave the meeting early today?", "May is followed by the base verb leave. Modal verbs are followed by a base verb without to."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Choose suitable forms for permission, polite requests, and offers of help.",
    items: [
      question("modals-permission-requests-offers-l2-r1", [
        "Could you possibly send the revised agenda before lunch?",
        "Would you mind closing the blinds while the projector is on?",
        "May I speak with the accounts manager for a moment?",
        "Shall I reserve a table near the window for the team?",
      ], "May I to speak with the accounts manager for a moment?", 1, "May I speak with the accounts manager for a moment?", "May I is followed by the base verb speak. Do not use to after may in a permission question."),
      question("modals-permission-requests-offers-l2-r2", [
        "Would you mind if I opened the window for a few minutes?",
        "Can you forward the booking confirmation to the group?",
        "Could I leave the parcel with you until this evening?",
        "Would you like me to call a taxi for the guests?",
      ], "Could I to leave the parcel with you until this evening?", 2, "Could I leave the parcel with you until this evening?", "Could I is followed directly by leave. Use the base verb after could in a permission request."),
      question("modals-permission-requests-offers-l2-r3", [
        "Could you tell me which entrance is open today?",
        "May we bring our own food into the picnic area?",
        "Would you mind moving your bag so someone can sit down?",
        "Shall we help the caretaker set up the chairs?",
      ], "Would you mind to move your bag so someone can sit down?", 3, "Would you mind moving your bag so someone can sit down?", "Would you mind is followed by the -ing form moving. Use would you mind + verb-ing, not would you mind to + verb."),
      question("modals-permission-requests-offers-l2-r4", [
        "Would you mind if we changed the meeting room to the ground floor?",
        "Could you please sign beside the date on this form?",
        "May I borrow the key until the maintenance team returns?",
        "Can I get you a chair while you wait for the appointment?",
      ], "Could you please to sign beside the date on this form?", 4, "Could you please sign beside the date on this form?", "Could you please is followed by the base verb sign. Do not add to after could in a request."),
      question("modals-permission-requests-offers-l2-r5", [
        "Could you send me the address when you have a moment?",
        "Would you mind if I used this seat for the presentation?",
        "Can your assistant prepare a second copy of the invoice?",
        "Shall I carry the display boards to the hall?",
      ], "Can your assistant prepares a second copy of the invoice?", 0, "Can your assistant prepare a second copy of the invoice?", "Can is followed by the base verb prepare. The verb after can does not take an -s ending."),
      question("modals-permission-requests-offers-l2-r6", [
        "May I use the staff entrance while the front doors are being repaired?",
        "Would you mind if I borrowed your umbrella until the bus arrives?",
        "Could we have the bill when you are ready, please?",
        "Would you like us to bring the samples to your office?",
      ], "Would you mind if I to borrowed your umbrella until the bus arrives?", 1, "Would you mind if I borrowed your umbrella until the bus arrives?", "Would you mind if is followed by a subject and past simple verb. Use would you mind if + subject + past simple."),
      question("modals-permission-requests-offers-l2-r7", [
        "Could I leave a message for the building supervisor?",
        "Shall I email the updated map to everyone?",
        "Would you mind turning the music down a little?",
        "Can we move the discussion to the smaller room?",
      ], "Shall I to email the updated map to everyone?", 2, "Shall I email the updated map to everyone?", "Shall is followed by the base verb email. Do not use to after shall when making an offer."),
      question("modals-permission-requests-offers-l2-r8", [
        "Would you like me to check the figures before you send them?",
        "Could you let me know if the delivery is delayed?",
        "May I ask the receptionist for a printed receipt?",
        "Would you mind if we moved the chairs closer to the screen?",
      ], "Would you mind if we will moved the chairs closer to the screen?", 3, "Would you mind if we moved the chairs closer to the screen?", "Would you mind if is followed by the past simple moved. Use the past simple after would you mind if, not will."),
      question("modals-permission-requests-offers-l2-r9", [
        "Can I help you carry those boxes to the storage room?",
        "Would you mind if the assistant joined us for the first part?",
        "Could you explain where the signed copies should go?",
        "May we wait here until the group leader returns?",
      ], "Could you to explain where the signed copies should go?", 4, "Could you explain where the signed copies should go?", "Could you is followed directly by explain. A modal request uses the base verb without to."),
      question("modals-permission-requests-offers-l2-r10", [
        "Could you possibly move your car away from the loading bay?",
        "Would you mind if I borrowed your notes for the afternoon?",
        "Shall we ask the organiser whether the room has a microphone?",
        "May I leave the equipment in this cupboard overnight?",
      ], "Shall we to ask the organiser whether the room has a microphone?", 0, "Shall we ask the organiser whether the room has a microphone?", "Shall is followed by the base verb ask. Do not use to after shall in an offer or suggestion."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use indirect requests and permission forms with the correct verb patterns.",
    items: [
      question("modals-permission-requests-offers-l3-r1", [
        "Would you mind telling me when the next train leaves?",
        "Could you let us know whether the side entrance is accessible?",
        "May I ask why the appointment has been moved?",
        "Would you be able to review the final paragraph this evening?",
      ], "May I to ask why the appointment has been moved?", 1, "May I ask why the appointment has been moved?", "May I is followed by the base verb ask. Use the base form after may in a permission question."),
      question("modals-permission-requests-offers-l3-r2", [
        "Would you mind if we postponed the demonstration until Thursday?",
        "Could you tell me where I should leave the signed documents?",
        "Would the technician mind checking the connection before we begin?",
        "Shall I arrange for the samples to be collected tomorrow?",
      ], "Would the technician mind to check the connection before we begin?", 2, "Would the technician mind checking the connection before we begin?", "Mind is followed by the -ing form checking. Use mind + verb-ing, not mind to + verb."),
      question("modals-permission-requests-offers-l3-r3", [
        "Would you mind if I were to record the instructions for my notes?",
        "May we use the conference phone for a call with the regional office?",
        "Could you possibly confirm the room number before sending the invitations?",
        "Would you like me to contact the supplier about the missing part?",
      ], "Could you possibly to confirm the room number before sending the invitations?", 3, "Could you possibly confirm the room number before sending the invitations?", "Could you possibly is followed by the base verb confirm. Do not add to after could in a polite request."),
      question("modals-permission-requests-offers-l3-r4", [
        "Can I get you anything while I am at the reception desk?",
        "Would you mind if the photographer took one more picture?",
        "Could I possibly have a few extra minutes to finish the form?",
        "Might I suggest a different time for the interview?",
      ], "Might I to suggest a different time for the interview?", 4, "Might I suggest a different time for the interview?", "Might is followed by the base verb suggest. Modal verbs take a base verb without to."),
      question("modals-permission-requests-offers-l3-r5", [
        "Would you mind if I used your desk while mine is being repaired?",
        "Could you arrange for the order to be delivered before noon?",
        "Shall I send the draft to the legal team for a quick review?",
        "May we speak with the coordinator after the briefing?",
      ], "Would you mind if I will use your desk while mine is being repaired?", 0, "Would you mind if I used your desk while mine is being repaired?", "Would you mind if is followed by the past simple used. Use the past simple after would you mind if."),
      question("modals-permission-requests-offers-l3-r6", [
        "Would you mind waiting in the lobby while I check the schedule?",
        "Could I ask you to clarify the final point in your email?",
        "Would you like us to reserve a quiet room for the interview?",
        "May I see the invoice before I approve the payment?",
      ], "Would you mind to wait in the lobby while I check the schedule?", 1, "Would you mind waiting in the lobby while I check the schedule?", "Would you mind is followed by the -ing form waiting. Use would you mind + verb-ing."),
      question("modals-permission-requests-offers-l3-r7", [
        "Could you possibly let the delivery team through the side gate?",
        "May I leave a note for the person who booked this room?",
        "Shall we ask the organiser to confirm the start time?",
        "Would you mind if we lowered the blinds during the film?",
      ], "May I to leave a note for the person who booked this room?", 2, "May I leave a note for the person who booked this room?", "May I is followed directly by leave. Use the base verb after may."),
      question("modals-permission-requests-offers-l3-r8", [
        "Would you mind if I sent the revised version to the printer?",
        "Could you tell me whether the stairs are open to visitors?",
        "Would the guests like us to arrange transport from the station?",
        "Can you let the maintenance team know about the noise?",
      ], "Can you to let the maintenance team know about the noise?", 3, "Can you let the maintenance team know about the noise?", "Can you is followed by the base verb let. Do not add to after can in a request."),
      question("modals-permission-requests-offers-l3-r9", [
        "Might I ask you to clarify what the final fee includes?",
        "Would you mind if the meeting started ten minutes later?",
        "Could the receptionist provide a copy of the visitor policy?",
        "Shall I bring the signed agreement to your office tomorrow?",
      ], "Could the receptionist provides a copy of the visitor policy?", 4, "Could the receptionist provide a copy of the visitor policy?", "Could is followed by the base verb provide. The verb after could does not take an -s ending."),
      question("modals-permission-requests-offers-l3-r10", [
        "Would you mind if we were to use the smaller room for the interview?",
        "May I borrow the projector until the training session ends?",
        "Would you be able to send the revised figures before the meeting?",
        "Would you mind forwarding this message to the whole team?",
      ], "Could you mind to forwarding this message to the whole team?", 0, "Would you mind forwarding this message to the whole team?", "Would you mind is followed by the -ing form forwarding. Use would you mind + verb-ing; do not combine could you with mind to."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Distinguish permission, requests, and offers in formal and indirect contexts.",
    items: [
      question("modals-permission-requests-offers-l4-r1", [
        "Would you mind if the auditors were to inspect the original records?",
        "Might I have a moment of your time to discuss the revised terms?",
        "Could you possibly arrange for the interpreter to join us remotely?",
        "Would you mind if I sent the draft to the external reviewer?",
      ], "Would you mind if I will sent the draft to the external reviewer?", 1, "Would you mind if I sent the draft to the external reviewer?", "Would you mind if is followed by the past simple sent. Use the past simple after would you mind if, not will."),
      question("modals-permission-requests-offers-l4-r2", [
        "May I be permitted to access the archive while the curator is present?",
        "Would you mind explaining how the figures were calculated?",
        "Could the committee consider extending the application deadline?",
        "Shall I have the revised copies delivered to each department?",
      ], "Could the committee to consider extending the application deadline?", 2, "Could the committee consider extending the application deadline?", "Could is followed directly by the base verb consider. Do not add to after could."),
      question("modals-permission-requests-offers-l4-r3", [
        "Would you mind if we were to move the discussion to a private room?",
        "Could you let me know whether the recording may be shared with participants?",
        "Might I offer to take the minutes while you lead the meeting?",
        "Would you mind if the technician checked the connection first?",
      ], "Would you mind if the technician to check the connection first?", 3, "Would you mind if the technician checked the connection first?", "Would you mind if is followed by the past simple checked. Use the past simple after would you mind if."),
      question("modals-permission-requests-offers-l4-r4", [
        "Could you possibly have the delivery redirected to the branch office?",
        "Would you like me to arrange a follow-up call with the project lead?",
        "May I ask that the final documents be kept confidential?",
        "Might you provide a brief summary before we close the session?",
      ], "Might you to provide a brief summary before we close the session?", 4, "Might you provide a brief summary before we close the session?", "Might is followed by the base verb provide. A modal verb is followed by a base verb without to."),
      question("modals-permission-requests-offers-l4-r5", [
        "Would you mind if I were to consult the legal team before answering?",
        "Could we possibly postpone the vote until all members have arrived?",
        "Shall I ask the coordinator to circulate the updated schedule?",
        "Might I suggest that we review the wording once more?",
      ], "Could we possibly to postpone the vote until all members have arrived?", 0, "Could we possibly postpone the vote until all members have arrived?", "Could is followed by the base verb postpone. Do not use to after could in a request or suggestion."),
      question("modals-permission-requests-offers-l4-r6", [
        "Would you mind if I were to ask the chair for clarification?",
        "May the research team access the anonymised records for this study?",
        "Would you mind if we submitted the report after the stated deadline?",
        "Could you have the attached receipt added to the expense file?",
      ], "Would you mind if we will submit the report after the stated deadline?", 1, "Would you mind if we submitted the report after the stated deadline?", "Would you mind if is followed by the past simple submitted. Use the past simple after would you mind if."),
      question("modals-permission-requests-offers-l4-r7", [
        "Might I ask whether the room can be made available before noon?",
        "Could you kindly confirm receipt of the revised contract?",
        "Would you like us to provide a written estimate for the additional work?",
        "Shall we have the spare equipment brought in from storage?",
      ], "Could you kindly to confirm receipt of the revised contract?", 2, "Could you kindly confirm receipt of the revised contract?", "Could you is followed by the base verb confirm. Do not add to after could in a polite request."),
      question("modals-permission-requests-offers-l4-r8", [
        "Would you mind if the venue were to remain open for another hour?",
        "May I have your permission to quote this section in the report?",
        "Could the assistant explain how the access codes should be reset?",
        "Would you mind if we had the forms translated before distribution?",
      ], "Would you mind if we will have the forms translated before distribution?", 3, "Would you mind if we had the forms translated before distribution?", "Would you mind if is followed by the past simple had. Use the past simple after would you mind if, not will have."),
      question("modals-permission-requests-offers-l4-r9", [
        "Could you possibly let the security team know when the visitors arrive?",
        "Might I request access to the records for the purpose of this review?",
        "Shall I ask the supplier whether the replacement can be expedited?",
        "Would you mind if I were to send a copy to the department head?",
      ], "Shall I to ask the supplier whether the replacement can be expedited?", 4, "Shall I ask the supplier whether the replacement can be expedited?", "Shall is followed by the base verb ask. Do not use to after shall when making an offer."),
      question("modals-permission-requests-offers-l4-r10", [
        "Would you mind if I were to record the discussion for the official minutes?",
        "May we be allowed to review the draft before it is published?",
        "Would you mind explaining why the access request was declined?",
        "Would you like me to prepare a summary for the next committee meeting?",
      ], "Could you mind explaining why the access request was declined?", 0, "Would you mind explaining why the access request was declined?", "Use would you mind + verb-ing; do not combine could you with mind. Would you mind is the request pattern and is followed by a gerund."),
    ],
  },
];
