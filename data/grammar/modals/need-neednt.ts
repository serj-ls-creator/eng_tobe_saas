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

export const needNeedntMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use need to for necessity and needn't for things that are not necessary.",
    items: [
      question("modals-need-neednt-l1-r1", [
        "I need to charge my phone before the long drive.",
        "You needn't bring a towel; the hotel provides one.",
        "We need to leave by six to catch the last bus.",
        "She needs to check the address before ordering a taxi.",
      ], "You needn't to bring a towel; the hotel provides one.", 0, "You needn't bring a towel; the hotel provides one.", "Needn't is a modal form and is followed by the base verb without to."),
      question("modals-need-neednt-l1-r2", [
        "They need to wear name badges during the conference.",
        "He needn't worry about the deposit; it has already been paid.",
        "The children need to wash their hands before lunch.",
        "Our neighbours needn't move their car until tomorrow.",
      ], "Our neighbours needn't to move their car until tomorrow.", 1, "Our neighbours needn't move their car until tomorrow.", "Needn't is followed directly by the base verb move. Do not use to after needn't."),
      question("modals-need-neednt-l1-r3", [
        "Do I need to print the ticket, or can I show it on my phone?",
        "She needs to speak to the course adviser before choosing a class.",
        "You needn't pay for parking after six in the evening.",
        "We needn't bring any food because dinner is included.",
      ], "We needn't brings any food because dinner is included.", 2, "We needn't bring any food because dinner is included.", "Needn't is followed by the base form bring. A modal form does not take an -s ending on the following verb."),
      question("modals-need-neednt-l1-r4", [
        "He needs to keep the receipt in case he returns the jacket.",
        "Need we book a table for a group of only four people?",
        "You don't need to wait outside; the doors are open now.",
        "The new assistant needs to check with the manager before changing a booking.",
      ], "The new assistant need checks with the manager before changing a booking.", 3, "The new assistant needs to check with the manager before changing a booking.", "Use needs to with a third-person singular subject. Need as an ordinary verb takes -s with he, she, or it, followed by to + verb."),
      question("modals-need-neednt-l1-r5", [
        "Do the guests need to sign in at reception?",
        "You needn't take your shoes off if you are only collecting a parcel.",
        "I need to ask the pharmacist whether this medicine causes drowsiness.",
        "He doesn't need to bring his own laptop to the training session.",
      ], "He doesn't need bring his own laptop to the training session.", 4, "He doesn't need to bring his own laptop to the training session.", "After doesn't need, use to + base verb. Need is an ordinary verb here, so the negative pattern is doesn't need to."),
      question("modals-need-neednt-l1-r6", [
        "Need I complete every section of the form before the appointment?",
        "She needn't call the office again; they have her number.",
        "We need to turn off the lights before locking the building.",
        "You don't need to reserve a seat for the free lecture.",
      ], "She needn't to call the office again; they have her number.", 0, "She needn't call the office again; they have her number.", "Needn't is followed by the base verb call, without to. Needn't is a modal form and takes no to before the main verb."),
      question("modals-need-neednt-l1-r7", [
        "The driver needs to fill the tank before returning the van.",
        "You needn't bring cash; the café accepts cards.",
        "Need we wait until the whole group has arrived?",
        "They don't need to wear formal clothes for the interview.",
      ], "Need we to wait until the whole group has arrived?", 1, "Need we wait until the whole group has arrived?", "In a question with modal need, use need + subject + base verb. When need is used as a modal, do not add to in the question."),
      question("modals-need-neednt-l1-r8", [
        "You need to keep the medicine away from direct sunlight.",
        "The children needn't bring their books to the activity room.",
        "Does this machine need to be switched off overnight?",
        "She needs to contact the delivery company about the delay.",
      ], "She need to contact the delivery company about the delay.", 2, "She needs to contact the delivery company about the delay.", "Use needs to with she. As an ordinary verb, need takes -s with a third-person singular subject."),
      question("modals-need-neednt-l1-r9", [
        "I don't need to make a copy because the office keeps a digital record.",
        "Do we need to bring identification to collect the parcel?",
        "You needn't worry about the spelling; the form can be corrected.",
        "He needn't wear a jacket in the warm weather.",
      ], "He needn't to wear a jacket in the warm weather.", 3, "He needn't wear a jacket in the warm weather.", "Needn't is followed directly by wear. Do not use to after needn't."),
      question("modals-need-neednt-l1-r10", [
        "The receptionist needs to confirm the room number with the organiser.",
        "Need I bring the original certificate, or is a scan enough?",
        "They needn't stay until the end of the presentation.",
        "We don't need to arrive before the doors open.",
      ], "We doesn't need to arrive before the doors open.", 4, "We don't need to arrive before the doors open.", "Use don't with we: we don't need to arrive. Form the negative of ordinary need with do/does + not + need to."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Form questions and negatives accurately, and distinguish needn't from don't need to.",
    items: [
      question("modals-need-neednt-l2-r1", [
        "You needn't submit the paper copy if you have already uploaded the file.",
        "Does Maya need to bring a letter from her school?",
        "We don't need to take the motorway if traffic is heavy.",
        "Need you explain the reason for the change in writing?",
      ], "Need you to explain the reason for the change in writing?", 1, "Need you explain the reason for the change in writing?", "In a modal need question, use need + subject + base verb. The modal question pattern is need + subject + base verb, without to."),
      question("modals-need-neednt-l2-r2", [
        "The volunteers need to arrive fifteen minutes before the event.",
        "He needn't have a printed copy; the digital version is accepted.",
        "You don't need to bring a separate charger because one is provided.",
        "Do these plants need to be watered every day?",
      ], "You don't need bring a separate charger because one is provided.", 2, "You don't need to bring a separate charger because one is provided.", "Use don't need to + base verb. Need is an ordinary verb in this negative, so it requires to before the main verb."),
      question("modals-need-neednt-l2-r3", [
        "Need we reserve the whole room for a meeting of six?",
        "She doesn't need to explain the delay; everyone has been informed.",
        "The technician needs to update the software before testing the device.",
        "They needn't wait for approval before arranging the delivery.",
      ], "They needn't to wait for approval before arranging the delivery.", 3, "They needn't wait for approval before arranging the delivery.", "Needn't is followed by the base verb wait. Do not add to after modal needn't."),
      question("modals-need-neednt-l2-r4", [
        "Do the applicants need to include references with the form?",
        "We needn't change trains if we take the direct service.",
        "He doesn't need to book a second appointment for the same issue.",
        "The display needs to be covered before the room is painted.",
      ], "The display need to be covered before the room is painted.", 4, "The display needs to be covered before the room is painted.", "Use needs to with the singular subject the display. Ordinary need takes -s in the third-person singular."),
      question("modals-need-neednt-l2-r5", [
        "The staff needn't attend the briefing if they completed it online.",
        "I need to check whether the library is open on public holidays.",
        "Need the visitors remove their coats before entering the gallery?",
        "She doesn't need to bring a passport for a domestic flight.",
      ], "The staff needn't to attend the briefing if they completed it online.", 0, "The staff needn't attend the briefing if they completed it online.", "Needn't is followed by the base verb attend. Modal needn't does not take to before the main verb."),
      question("modals-need-neednt-l2-r6", [
        "You needn't sign the second copy; it is for your records only.",
        "Does the caretaker need to lock the side entrance as well?",
        "We need to check the measurements before ordering the curtains.",
        "She doesn't need to stay late because the report is finished.",
      ], "She don't need to stay late because the report is finished.", 1, "She doesn't need to stay late because the report is finished.", "Use doesn't with she: she doesn't need to stay. The negative of ordinary need takes does not with a third-person singular subject."),
      question("modals-need-neednt-l2-r7", [
        "Need I bring a printed ticket if I have the booking email?",
        "You don't need to wait for me; I can meet you at the station.",
        "The parcel needn't be opened until the recipient is present.",
        "He needn't check the figures again because they have been verified.",
      ], "He needn't checks the figures again because they have been verified.", 2, "He needn't check the figures again because they have been verified.", "Needn't is followed by the base verb check. The verb after modal needn't does not take an -s ending."),
      question("modals-need-neednt-l2-r8", [
        "The new members need to complete the online safety course.",
        "Need we send a copy of the receipt with the application?",
        "You needn't pay a deposit for a reservation of fewer than five people.",
        "Does the meeting need to finish before the building closes?",
      ], "Need we to send a copy of the receipt with the application?", 3, "Need we send a copy of the receipt with the application?", "Use need + subject + base verb in this modal question. Modal need in questions is followed by the subject and base verb, without to."),
      question("modals-need-neednt-l2-r9", [
        "He needs to collect the replacement key from the front desk.",
        "The guests don't need to bring anything for the reception.",
        "Need the driver stop at the checkpoint before entering the site?",
        "We needn't print the schedule; it is posted on the noticeboard.",
      ], "Need the driver to stop at the checkpoint before entering the site?", 4, "Need the driver stop at the checkpoint before entering the site?", "Modal need questions use need + subject + base verb, without to."),
      question("modals-need-neednt-l2-r10", [
        "You don't need to tell the whole story if you are uncomfortable.",
        "Does the printer need to be connected to the office network?",
        "We needn't pack lunch because food is available at the venue.",
        "They need to return the equipment before the building closes.",
      ], "We needn't to pack lunch because food is available at the venue.", 0, "We needn't pack lunch because food is available at the venue.", "Needn't is followed directly by pack. Do not use to after needn't."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use needn't have for unnecessary actions that happened, and didn't need to for past lack of necessity.",
    items: [
      question("modals-need-neednt-l3-r1", [
        "You needn't have printed the tickets; the staff accepted the booking email.",
        "We didn't need to wait because the doors were already open.",
        "She needn't have brought a coat; the hall was warm.",
        "They needed to show their passes before entering the restricted area.",
      ], "She needn't to have brought a coat; the hall was warm.", 1, "She needn't have brought a coat; the hall was warm.", "Needn't have is followed by the past participle brought. Use needn't have + past participle for an unnecessary action that was done."),
      question("modals-need-neednt-l3-r2", [
        "I didn't need to call a taxi because my colleague offered me a lift.",
        "He needn't have booked two rooms; one large room was available.",
        "The assistant needed to check every figure before sending the invoice.",
        "They needn't have taken their laptops; computers were provided.",
      ], "They needn't have took their laptops; computers were provided.", 2, "They needn't have taken their laptops; computers were provided.", "Needn't have is followed by the past participle taken. Use the past participle after needn't have."),
      question("modals-need-neednt-l3-r3", [
        "Need you have paid for express delivery when the standard service arrived in time?",
        "We didn't need to reserve seats because the auditorium was nearly empty.",
        "She needn't have worried; the manager had already approved the request.",
        "You needed to have the original form signed before submitting it.",
      ], "Need you to have paid for express delivery when the standard service arrived in time?", 3, "Need you have paid for express delivery when the standard service arrived in time?", "Modal need questions use need + subject + have + past participle, without to."),
      question("modals-need-neednt-l3-r4", [
        "They needn't have driven across town; the office had the document already.",
        "I didn't need to bring cash because the ticket machine accepted cards.",
        "The crew needed to secure the equipment before the storm arrived.",
        "You needn't have written your password on the envelope.",
      ], "You needn't have wrote your password on the envelope.", 4, "You needn't have written your password on the envelope.", "Needn't have is followed by the past participle written. Use written, not the simple past wrote, after needn't have."),
      question("modals-need-neednt-l3-r5", [
        "She didn't need to print the report; the director read it on screen.",
        "We needn't have bought extra chairs because the venue supplied them.",
        "He needn't have gone back to the office; the keys were in his bag.",
        "The players needed to warm up before the match began.",
      ], "He needn't have went back to the office; the keys were in his bag.", 0, "He needn't have gone back to the office; the keys were in his bag.", "Needn't have is followed by the past participle gone. Use the past participle after needn't have."),
      question("modals-need-neednt-l3-r6", [
        "Need they have sent the originals by courier, or would scans have been enough?",
        "The guests needn't have waited outside; the room was ready.",
        "I needed to replace the battery before the alarm would work again.",
        "We didn't need to take the earlier train after the meeting was postponed.",
      ], "We didn't need to takes the earlier train after the meeting was postponed.", 1, "We didn't need to take the earlier train after the meeting was postponed.", "Didn't need to is followed by the base verb take. After didn't need to, use the base form of the verb."),
      question("modals-need-neednt-l3-r7", [
        "You needn't have stayed until the end; the final section was optional.",
        "They didn't need to hire a van because the boxes fit in two cars.",
        "Need we have completed the survey before the appointment?",
        "The receptionist needed to confirm the booking with the organiser.",
      ], "Need we to have completed the survey before the appointment?", 2, "Need we have completed the survey before the appointment?", "Modal need questions use need + subject + have + past participle, without to."),
      question("modals-need-neednt-l3-r8", [
        "He didn't need to bring a jacket because the weather stayed warm.",
        "We needn't have printed the maps; everyone had the route on a phone.",
        "The engineers needed to shut down the system before making repairs.",
        "She needn't have spoken to the manager; the issue was resolved.",
      ], "She needn't have spoke to the manager; the issue was resolved.", 3, "She needn't have spoken to the manager; the issue was resolved.", "Needn't have is followed by the past participle spoken. Use spoken, the past participle of speak, after needn't have."),
      question("modals-need-neednt-l3-r9", [
        "I needn't have made a second copy; the first one was clear enough.",
        "Need the witness have signed the statement before leaving?",
        "They didn't need to change hotels when the conference venue moved.",
        "We needed to check the weather before planning the outdoor event.",
      ], "Need the witness to have signed the statement before leaving?", 4, "Need the witness have signed the statement before leaving?", "Modal need questions use need + subject + have + past participle, without to."),
      question("modals-need-neednt-l3-r10", [
        "She didn't need to ask for directions because the station was clearly marked.",
        "You needn't have worried about the delay; the appointment was moved.",
        "We needed to keep the receipt until the refund appeared in the account.",
        "He needn't have chosen the most expensive delivery option.",
      ], "He needn't have chose the most expensive delivery option.", 0, "He needn't have chosen the most expensive delivery option.", "Needn't have is followed by the past participle chosen. Use the past participle chosen after needn't have."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Distinguish modal need, ordinary need, and past forms according to meaning and register.",
    items: [
      question("modals-need-neednt-l4-r1", [
        "The auditors need not have requested another copy; the original was legible.",
        "You didn't need to attend the second session, although you chose to.",
        "Need the applicant have disclosed the old address on this form?",
        "The archive doesn't need to remain open after the final group leaves.",
      ], "The auditors need not to have requested another copy; the original was legible.", 1, "The auditors need not have requested another copy; the original was legible.", "Need not have is followed directly by the past participle, without to."),
      question("modals-need-neednt-l4-r2", [
        "She needn't have sent the documents twice; the first delivery was logged.",
        "We didn't need to book a guide because the exhibition included an audio tour.",
        "The equipment need not be disconnected while the backup is running.",
        "Needn't the technician inspect the unit before restarting it?",
      ], "Needn't the technician to inspect the unit before restarting it?", 2, "Needn't the technician inspect the unit before restarting it?", "Needn't does not take to; use needn't + subject + base verb. In a modal question, needn't is followed by the subject and base verb."),
      question("modals-need-neednt-l4-r3", [
        "They needn't have taken the ring road; the central route was clear.",
        "I didn't need to tell her twice because she understood the instructions.",
        "Need you have waited for written approval before beginning the work?",
        "The label doesn't need to include the batch number in this case.",
      ], "Need you to have waited for written approval before beginning the work?", 3, "Need you have waited for written approval before beginning the work?", "Modal need questions use need + subject + base verb, without to."),
      question("modals-need-neednt-l4-r4", [
        "The trainees needn't have completed the paper form; the online version was accepted.",
        "You don't need to replace the whole unit if only the cable is damaged.",
        "Need the records be stored in a separate cabinet overnight?",
        "He needn't have driven to the depot; the replacement was delivered.",
      ], "He needn't have drove to the depot; the replacement was delivered.", 4, "He needn't have driven to the depot; the replacement was delivered.", "Needn't have is followed by the past participle driven. Use driven, not drove, after needn't have."),
      question("modals-need-neednt-l4-r5", [
        "Need we have informed the supplier before arranging an independent inspection?",
        "She didn't need to use the emergency exit because the main door was open.",
        "The committee need not have postponed the vote; all members were present.",
        "You needn't have explained the delay again; the team has the details.",
      ], "You needn't have to explain the delay again; the team has the details.", 0, "You needn't have explained the delay again; the team has the details.", "Needn't have is followed by the past participle explained, without to. Use needn't have + past participle; do not insert to."),
      question("modals-need-neednt-l4-r6", [
        "The manager didn't need to approve the change because it was within our budget.",
        "Need the witness have repeated the statement in front of the panel?",
        "I needn't have printed the itinerary; the hotel sent a copy to my phone.",
        "The server needs to be restarted after the security update is installed.",
      ], "Need the witness to have repeated the statement in front of the panel?", 1, "Need the witness have repeated the statement in front of the panel?", "Modal need questions use need + subject + base verb, without to."),
      question("modals-need-neednt-l4-r7", [
        "You needn't have booked a second appointment; the first one included both checks.",
        "The library doesn't need to close while the reading room is being cleaned.",
        "They didn't need to change the route after the road reopened.",
        "Need we have kept the original packaging for the warranty claim?",
      ], "They didn't need to changed the route after the road reopened.", 2, "They didn't need to change the route after the road reopened.", "Didn't need to is followed by the base verb change. After didn't need to, use the base form, not the past form."),
      question("modals-need-neednt-l4-r8", [
        "The client need not have signed every page; only the final page was required.",
        "We needed to have the revised figures checked by an independent accountant.",
        "Need the package be opened in front of the delivery driver?",
        "She doesn't need to provide another reference for the same application.",
      ], "The client need not have sign every page; only the final page was required.", 3, "The client need not have signed every page; only the final page was required.", "Use the past participle signed after need not have."),
      question("modals-need-neednt-l4-r9", [
        "We needn't have paid for overnight shipping; the parcel arrived early.",
        "Does the contractor need to provide proof of insurance before starting?",
        "I didn't need to have the documents translated because they were already in English.",
        "Need you have retained the confirmation email for the audit?",
      ], "Need you to have retained the confirmation email for the audit?", 4, "Need you have retained the confirmation email for the audit?", "Modal need questions use need + subject + have + past participle, without to."),
      question("modals-need-neednt-l4-r10", [
        "The team needn't have repeated the test; the first result was reliable.",
        "You didn't need to call the help desk because the reset link worked.",
        "The sensor needs to be recalibrated after each move.",
        "Need the visitors have removed their shoes before entering the gallery?",
      ], "Need the visitors to have removed their shoes before entering the gallery?", 0, "Need the visitors have removed their shoes before entering the gallery?", "Modal need questions do not use to before the main verb."),
    ],
  },
];
