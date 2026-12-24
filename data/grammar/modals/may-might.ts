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

export const mayMightMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use may and might with the base verb to talk about possibility and permission.",
    items: [
      question("modals-may-might-l1-r1", [
        "It may rain later, so take an umbrella with you.",
        "Might I borrow your dictionary for a moment?",
        "The parcel might arrive before the weekend.",
        "You may leave your coat on the chair by the door.",
      ], "She mays join us for dinner after her class.", 0, "She may join us for dinner after her class.", "May is a modal verb and does not take -s in the third-person singular."),
      question("modals-may-might-l1-r2", [
        "The outdoor concert might be cancelled if the wind gets stronger.",
        "You may use the staff entrance while the main door is repaired.",
        "I might call the hotel to confirm our booking.",
        "May I sit here while I wait for my appointment?",
      ], "You may to use the staff entrance while the main door is repaired.", 1, "You may use the staff entrance while the main door is repaired.", "Use the base verb without to after may."),
      question("modals-may-might-l1-r3", [
        "The keys might be in the drawer beside the telephone.",
        "She may know a quieter way to reach the station.",
        "They might visit the coastal village if the weather stays clear.",
        "May we take these chairs outside for the afternoon?",
      ], "They might visits the coastal village if the weather stays clear.", 2, "They might visit the coastal village if the weather stays clear.", "Might is followed by the base verb visit, not visits."),
      question("modals-may-might-l1-r4", [
        "Might you be able to send the revised timetable today?",
        "He may need another day to finish the report.",
        "The train might be delayed by the repair work near the bridge.",
        "It may snow in the hills overnight.",
      ], "It may to snow in the hills overnight.", 3, "It may snow in the hills overnight.", "May is followed by the base form snow, without to."),
      question("modals-may-might-l1-r5", [
        "She might be at the library, because her bicycle is outside.",
        "You may ask the receptionist for a visitor's pass.",
        "The new route might save us ten minutes in the morning.",
        "We may need to bring a warmer jacket for the evening.",
      ], "The children might plays in the garden after lunch.", 4, "The children might play in the garden after lunch.", "Use the base form play after might."),
      question("modals-may-might-l1-r6", [
        "Could you check whether the museum may be open on Monday?",
        "I might leave a little earlier if the meeting ends soon.",
        "They may arrive by taxi if the buses are full.",
        "The answer might depend on which map you are using.",
      ], "I might to leave a little earlier if the meeting ends soon.", 0, "I might leave a little earlier if the meeting ends soon.", "Might is followed directly by the base verb leave."),
      question("modals-may-might-l1-r7", [
        "May I ask you a question about the final exercise?",
        "The delivery might come before noon if the driver takes the bypass.",
        "He may know where the spare batteries are stored.",
        "She might be waiting near the side entrance.",
      ], "The delivery might comes before noon if the driver takes the bypass.", 1, "The delivery might come before noon if the driver takes the bypass.", "Might is followed by the base form come, not comes."),
      question("modals-may-might-l1-r8", [
        "The shop may close early on the day before the holiday.",
        "Might we have another few minutes to finish the discussion?",
        "This path might become muddy after several hours of rain.",
        "You may leave the completed form with the office manager.",
      ], "This path might to become muddy after several hours of rain.", 2, "This path might become muddy after several hours of rain.", "Might is followed by the base verb become, without to."),
      question("modals-may-might-l1-r9", [
        "They may choose a different date for the opening ceremony.",
        "The parcel might be waiting at the collection point downstairs.",
        "May we use the smaller meeting room this afternoon?",
        "I might call you after I speak with the technician.",
      ], "I might to call you after I speak with the technician.", 3, "I might call you after I speak with the technician.", "Use the base form call after might."),
      question("modals-may-might-l1-r10", [
        "She may bring a friend to the exhibition if there is enough space.",
        "The weather might change before we reach the campsite.",
        "Might I leave my bicycle in the covered area overnight?",
        "The manager may explain the new schedule at tomorrow's meeting.",
      ], "Our neighbours might to arrive after the film has started.", 4, "Our neighbours might arrive after the film has started.", "Might is followed by the base verb arrive, without to."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use may and might for uncertain situations, polite permission and possible plans.",
    items: [
      question("modals-may-might-l2-r1", [
        "The caretaker may have a spare key in the office.",
        "It might take longer to reach the village during the festival.",
        "May I borrow the projector for the afternoon workshop?",
        "They might postpone the match if the ground stays wet.",
      ], "They might to postpone the match if the ground stays wet.", 0, "They might postpone the match if the ground stays wet.", "Might is followed by the base verb postpone, without to."),
      question("modals-may-might-l2-r2", [
        "Could I leave a message for the building supervisor?",
        "You may store your bags in the lockers near reception.",
        "The new bridge might reduce traffic through the town centre.",
        "She may not know that the meeting time has changed.",
      ], "You may to store your bags in the lockers near reception.", 1, "You may store your bags in the lockers near reception.", "May is followed by the base verb store, not to + verb."),
      question("modals-may-might-l2-r3", [
        "We may need to take a different road if the tunnel is closed.",
        "The announcement might be difficult to hear from the back row.",
        "He may forget to bring the receipt unless we remind him.",
        "Might I speak to the person in charge of the evening class?",
      ], "He may forgets to bring the receipt unless we remind him.", 2, "He may forget to bring the receipt unless we remind him.", "Use the base form forget after may."),
      question("modals-may-might-l2-r4", [
        "May I use this table while I wait for my colleague?",
        "The office might remain open during the building work.",
        "She may have the latest version of the instruction sheet.",
        "This medicine might cause drowsiness, so read the label carefully.",
      ], "This medicine might to cause drowsiness, so read the label carefully.", 3, "This medicine might cause drowsiness, so read the label carefully.", "Might is followed directly by the base verb cause."),
      question("modals-may-might-l2-r5", [
        "The committee might choose to delay the vote until Friday.",
        "You may sit in the front row if those seats are available.",
        "The train may arrive a few minutes later than scheduled.",
        "They might be looking for a larger room for the workshop.",
      ], "Our guide migh help us find the entrance to the nature reserve.", 4, "Our guide might help us find the entrance to the nature reserve.", "The correct spelling is might; use might + base verb help."),
      question("modals-may-might-l2-r6", [
        "The caretaker might know why the alarm sounded last night.",
        "Could you explain how this ticket machine works?",
        "We may have to change our plans if the ferry is cancelled.",
        "It might be easier to carry the boxes through the side door.",
      ], "May you to explain how this ticket machine works?", 0, "Could you explain how this ticket machine works?", "Use could or can for a request. May + subject is used for permission, not a polite request for someone to explain something."),
      question("modals-may-might-l2-r7", [
        "There may be another copy of the report in the archive.",
        "She might know a good mechanic who works nearby.",
        "May I take a seat while the receptionist checks my details?",
        "The roads might be icy on the way to the village.",
      ], "She might to know a good mechanic who works nearby.", 1, "She might know a good mechanic who works nearby.", "Might is followed by the base verb know, without to."),
      question("modals-may-might-l2-r8", [
        "The invitation may include a map of the conference venue.",
        "He might be able to help us set up the display.",
        "It may become warmer after the clouds clear.",
        "Might I ask how long the guided tour usually lasts?",
      ], "It may becomes warmer after the clouds clear.", 2, "It may become warmer after the clouds clear.", "May is followed by the base form become."),
      question("modals-may-might-l2-r9", [
        "You may use the staff entrance while the main doors are being repaired.",
        "The final decision might depend on the results of the survey.",
        "She might leave her notes in the classroom after the lesson.",
        "The delivery may arrive before the shop closes.",
      ], "The delivery may to arrive before the shop closes.", 3, "The delivery may arrive before the shop closes.", "May is followed by the base form arrive, without to."),
      question("modals-may-might-l2-r10", [
        "They may be able to finish the work before the weekend.",
        "The new schedule might affect people who travel by bus.",
        "Might I borrow your notes until the end of the lesson?",
        "We may need to contact the supplier about the missing parts.",
      ], "He might arrives after the first speaker has started.", 4, "He might arrive after the first speaker has started.", "Use the base form arrive after might."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use may or might with continuous and perfect forms to discuss possible current or past situations.",
    items: [
      question("modals-may-might-l3-r1", [
        "The missing documents may have been placed in the wrong folder.",
        "She might be speaking to the accounts team about the invoice.",
        "We may have to wait until the roadworks are finished.",
        "The witness might have seen the cyclist before turning the corner.",
      ], "The witness might have saw the cyclist before turning the corner.", 0, "The witness might have seen the cyclist before turning the corner.", "Use might have + past participle: might have seen."),
      question("modals-may-might-l3-r2", [
        "The technician may be checking the connection in the server room.",
        "They might have left their coats in the taxi after the concert.",
        "Could the figures have been copied from an earlier version?",
        "The train may have been delayed by a signal problem near the station.",
      ], "The train may has been delayed by a signal problem near the station.", 1, "The train may have been delayed by a signal problem near the station.", "Use may have + past participle: may have been."),
      question("modals-may-might-l3-r3", [
        "You may have misunderstood the directions because the sign was damaged.",
        "I might be able to bring the extra chairs after work.",
        "They may have forgotten to include the final page in the packet.",
        "The manager might be waiting for confirmation from the head office.",
      ], "They may to have forgotten to include the final page in the packet.", 2, "They may have forgotten to include the final page in the packet.", "Use may have + past participle: may have forgotten."),
      question("modals-may-might-l3-r4", [
        "The children may be playing in the garden behind the house.",
        "She might have taken the earlier bus after all.",
        "This could be the reason the printer stopped working.",
        "He might have left his glasses on the desk beside the window.",
      ], "He might has left his glasses on the desk beside the window.", 3, "He might have left his glasses on the desk beside the window.", "Use might have + past participle: might have left."),
      question("modals-may-might-l3-r5", [
        "The road may have become unsafe after last night's heavy rain.",
        "She might be working from home while the office is redecorated.",
        "I may need to ask the tutor for another example.",
        "The message might have been sent to the wrong address.",
      ], "The package may have arrive at the depot earlier this morning.", 4, "The package may have arrived at the depot earlier this morning.", "Use may have + past participle: may have arrived."),
      question("modals-may-might-l3-r6", [
        "They might have missed the announcement while they were outside.",
        "The students may be preparing their presentations in the library.",
        "She may have to reschedule the interview because of the train strike.",
        "The surface might be slippery near the entrance.",
      ], "The surface might be slip near the entrance after the cleaning.", 0, "The surface might be slippery near the entrance after the cleaning.", "After might be, use an adjective: might be slippery."),
      question("modals-may-might-l3-r7", [
        "The caller may have misunderstood which entrance to use.",
        "We might be waiting in the wrong queue for these tickets.",
        "The missing book could still be in the return box.",
        "She may be looking for the room where the interview is scheduled.",
      ], "We might to be waiting in the wrong queue for these tickets.", 1, "We might be waiting in the wrong queue for these tickets.", "Might is followed by be + -ing for a possible action in progress; do not use to."),
      question("modals-may-might-l3-r8", [
        "The driver may have taken a different route to avoid the roadworks.",
        "He might be considering whether to accept the transfer.",
        "They may have chosen the smaller venue because it was less expensive.",
        "Could the sound be coming from the ventilation system?",
      ], "They may have chose the smaller venue because it was less expensive.", 2, "They may have chosen the smaller venue because it was less expensive.", "Use may have + past participle: may have chosen."),
      question("modals-may-might-l3-r9", [
        "The committee might be reviewing the applications this afternoon.",
        "She may have left her umbrella on the bus.",
        "The results could have been affected by the power interruption.",
        "He might have to submit another copy of the form.",
      ], "He might have to submits another copy of the form.", 3, "He might have to submit another copy of the form.", "In might have to, use the base verb after to: submit."),
      question("modals-may-might-l3-r10", [
        "We may be able to repair the chair instead of replacing it.",
        "The post might have arrived while we were at the shops.",
        "She may be discussing the budget with the project manager.",
        "They might have been waiting outside when the doors opened.",
      ], "The workers may to have been using the wrong cable during the test.", 4, "The workers may have been using the wrong cable during the test.", "Use may have been + -ing for a possible ongoing past action; do not add to."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Apply may and might in nuanced deductions, tentative conclusions, concessions and fixed expressions.",
    items: [
      question("modals-may-might-l4-r1", [
        "The figures may have been misread because the original scan was blurred.",
        "She might well decide to stay another day if the weather improves.",
        "The witness could be mistaken about the time the vehicle arrived.",
        "The new policy may require staff to complete an additional form.",
      ], "The new policy may requires staff to complete an additional form.", 0, "The new policy may require staff to complete an additional form.", "May is followed by the base verb require, not requires."),
      question("modals-may-might-l4-r2", [
        "The missing receipt might have been filed with last month's invoices.",
        "The manager may have overlooked the updated instructions.",
        "There might be a simpler way to complete the application online.",
        "It may well take several weeks for the replacement part to arrive.",
      ], "The manager may to have overlooked the updated instructions.", 1, "The manager may have overlooked the updated instructions.", "Use may have + past participle: may have overlooked."),
      question("modals-may-might-l4-r3", [
        "Although the first attempt failed, the revised method might still work.",
        "The original document may have been damaged before it reached the archive.",
        "The new schedule might affect staff who work split shifts.",
        "You may want to compare the final figures with the signed records.",
      ], "The new schedule might to affect staff who work split shifts.", 2, "The new schedule might affect staff who work split shifts.", "Might is followed directly by the base verb affect."),
      question("modals-may-might-l4-r4", [
        "The figures may not include the service charge, so check the invoice.",
        "She may have to explain the delay to the project team.",
        "The error could have resulted from a change in the data format.",
        "She may have to explains the delay to the project team.",
      ], "He might as well take the earlier train if he is already at the station.", 3, "She may have to explain the delay to the project team.", "After may have to, use the base verb explain."),
      question("modals-may-might-l4-r5", [
        "The interview may have been recorded before the equipment was moved.",
        "Might I suggest a short break before we review the last section?",
        "They might as well use the side entrance while the main door is repaired.",
        "The pattern might be indicating that the sensor needs adjustment.",
      ], "The pattern might indicates that the sensor needs adjustment.", 4, "The pattern might indicate that the sensor needs adjustment.", "Might is followed by the base verb indicate, not indicates."),
      question("modals-may-might-l4-r6", [
        "The visitor might have left before the receptionist returned from lunch.",
        "She may well have misunderstood what the supplier promised to deliver.",
        "The current draft may contain an outdated reference to the old policy.",
        "Although it seems unlikely, the missing key could still be in the lock.",
      ], "The current draft may to contain an outdated reference to the old policy.", 0, "The current draft may contain an outdated reference to the old policy.", "May is followed by the base verb contain, without to."),
      question("modals-may-might-l4-r7", [
        "I might have chosen a different route if I had known about the closure.",
        "The notice may not apply to visitors who have booked online.",
        "The team could be working from the temporary office this week.",
        "The evidence might have to be reviewed by an independent specialist.",
      ], "The evidence might have reviewed by an independent specialist.", 1, "The evidence might have to be reviewed by an independent specialist.", "For a passive possibility, use might have to be + past participle: might have to be reviewed."),
      question("modals-may-might-l4-r8", [
        "The repair might have been completed before the inspection began.",
        "She may well ask for clarification before signing the agreement.",
        "The manager might as well send the corrected file now.",
        "The figures could have changed after the latest update.",
      ], "The manager might as well to send the corrected file now.", 2, "The manager might as well send the corrected file now.", "Might as well is followed by the base verb without to."),
      question("modals-may-might-l4-r9", [
        "The email may have been filtered into the promotions folder.",
        "They might be able to reduce the noise by moving the equipment.",
        "That explanation may account for the difference between the two totals.",
        "The report might have been based on incomplete information.",
      ], "The report might to have been based on incomplete information.", 3, "The report might have been based on incomplete information.", "Use might have been + past participle for a possible past situation."),
      question("modals-may-might-l4-r10", [
        "The route may be safer after the council installs the new lights.",
        "Might I ask whether the final figures have been checked independently?",
        "The supplier could have sent the replacement parts to another branch.",
        "She may have been working on the proposal when the message arrived.",
      ], "He might has misunderstood the warning because the text was partly covered.", 4, "He might have misunderstood the warning because the text was partly covered.", "Use might have + past participle: might have misunderstood."),
    ],
  },
];
