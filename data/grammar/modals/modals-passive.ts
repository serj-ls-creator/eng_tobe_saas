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

export const modalPassiveMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Form the passive with a modal verb, be, and a past participle.",
    items: [
      question("modals-modals-passive-l1-r1", [
        "All bags must be checked before passengers enter the platform.",
        "The meeting can be moved to the smaller room.",
        "These forms should be signed in blue or black ink.",
        "The front door must be locked after the last class.",
      ], "The front door must locked after the last class.", 0, "The front door must be locked after the last class.", "Use modal + be + past participle: must be locked. The passive after a modal is formed with modal + be + past participle."),
      question("modals-modals-passive-l1-r2", [
        "The old computers may be replaced before the next term.",
        "This medicine should be stored away from direct sunlight.",
        "The application can be completed online.",
        "The damaged window could be repaired before the guests arrive.",
      ], "The damaged window could be repair before the guests arrive.", 1, "The damaged window could be repaired before the guests arrive.", "Use the past participle repaired after could be. The modal passive uses be + past participle, not the base form."),
      question("modals-modals-passive-l1-r3", [
        "The library must be kept quiet during the exam period.",
        "Could the parcel be delivered to the office instead?",
        "Protective glasses should be worn in this workshop.",
        "The results may be published on the noticeboard tomorrow.",
      ], "The results may published on the noticeboard tomorrow.", 2, "The results may be published on the noticeboard tomorrow.", "Add be before the past participle published. Use modal + be + past participle in a modal passive."),
      question("modals-modals-passive-l1-r4", [
        "The spare keys should be kept at reception.",
        "A refund can be requested within thirty days.",
        "The hall might be used for the afternoon session.",
        "This document must be signed by every applicant.",
      ], "This document must be sign by every applicant.", 3, "This document must be signed by every applicant.", "Use the past participle signed. A passive construction needs a past participle after be."),
      question("modals-modals-passive-l1-r5", [
        "The instructions can be found on the back of the package.",
        "The lights should be switched off before you leave.",
        "These tickets may be used on any weekday service.",
        "The room must be cleaned before the next group arrives.",
      ], "These tickets may be use on any weekday service.", 4, "These tickets may be used on any weekday service.", "Use the past participle used after may be. The modal passive pattern is modal + be + past participle."),
      question("modals-modals-passive-l1-r6", [
        "The visitor badges must be returned before leaving the building.",
        "The final schedule can be downloaded from the school website.",
        "The door should be left open during the delivery.",
        "All electronic devices may be inspected at the entrance.",
      ], "The visitor badges must to be returned before leaving the building.", 0, "The visitor badges must be returned before leaving the building.", "Use must be + past participle, without to. A modal passive uses modal + be + past participle; do not add to."),
      question("modals-modals-passive-l1-r7", [
        "The storage room may be locked after the inventory is finished.",
        "New staff can be trained by an experienced colleague.",
        "The payment should be made before the booking is confirmed.",
        "The tables must be arranged in rows for the presentation.",
      ], "New staff can be train by an experienced colleague.", 1, "New staff can be trained by an experienced colleague.", "Use the past participle trained. After can be, use a past participle in the passive."),
      question("modals-modals-passive-l1-r8", [
        "The lost property box should be checked at the end of each day.",
        "The key can be collected from the main office.",
        "These instructions must be followed carefully.",
        "A second copy might be provided on request.",
      ], "A second copy might be provides on request.", 2, "A second copy might be provided on request.", "Use the past participle provided. The passive requires a past participle after might be."),
      question("modals-modals-passive-l1-r9", [
        "The damaged books must be removed from the shelves.",
        "A later appointment can be arranged by telephone.",
        "The windows should be closed before the storm arrives.",
        "The new entrance may be used by visitors from Monday.",
      ], "A later appointment can be arrange by telephone.", 3, "A later appointment can be arranged by telephone.", "Use the past participle arranged after can be. A modal passive uses be + past participle."),
      question("modals-modals-passive-l1-r10", [
        "The parcel should be sent to the updated address.",
        "The equipment can be stored in the locked cabinet.",
        "All names must be written clearly on the register.",
        "The road may be closed during the repair work.",
      ], "The parcel should be send to the updated address.", 4, "The parcel should be sent to the updated address.", "Use the past participle sent. The passive form after should be requires a past participle."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use modal passives in negatives, questions, instructions, and recommendations.",
    items: [
      question("modals-modals-passive-l2-r1", [
        "The old password shouldn't be used after the system update.",
        "Can the final invoice be sent to both departments?",
        "The emergency exit must not be blocked by equipment.",
        "These samples should be labelled before they are stored.",
      ], "The old password shouldn't be use after the system update.", 0, "The old password shouldn't be used after the system update.", "Use the past participle used after shouldn't be. Negative modal passives still follow modal + be + past participle."),
      question("modals-modals-passive-l2-r2", [
        "Should the application be submitted before the end of the month?",
        "The chairs may not be moved without permission.",
        "The damaged parcel could not be delivered because the address was incomplete.",
        "The online form can be saved and completed later.",
      ], "The damaged parcel could not be deliver because the address was incomplete.", 1, "The damaged parcel could not be delivered because the address was incomplete.", "Use the past participle delivered. In a negative modal passive, use modal + not + be + past participle."),
      question("modals-modals-passive-l2-r3", [
        "The completed forms must be placed in the green folder.",
        "Could the instructions be printed in a larger font?",
        "The faulty cable shouldn't be used until it has been checked.",
        "The meeting room may be booked by staff members only.",
      ], "The faulty cable shouldn't be to use until it has been checked.", 2, "The faulty cable shouldn't be used until it has been checked.", "Use shouldn't be + past participle used. Do not insert to between be and the past participle."),
      question("modals-modals-passive-l2-r4", [
        "The deadline can be extended if the department approves the request.",
        "Should the original receipt be kept for the warranty claim?",
        "Personal details must not be shared without the customer's consent.",
        "The entrance might not be open during the maintenance work.",
      ], "Personal details must not be share without the customer's consent.", 3, "Personal details must not be shared without the customer's consent.", "Use the past participle shared after must not be."),
      question("modals-modals-passive-l2-r5", [
        "Can the seating plan be changed after the invitations are sent?",
        "The equipment should not be left outside overnight.",
        "These certificates may be collected from the front desk.",
        "The missing page could be added to the digital copy.",
      ], "Can the seating plan be change after the invitations are sent?", 4, "Can the seating plan be changed after the invitations are sent?", "Use be + past participle changed in the passive question. A modal passive question follows modal + subject + be + past participle."),
      question("modals-modals-passive-l2-r6", [
        "The instructions can be downloaded as a PDF file.",
        "The outside lights should be checked before the building is closed.",
        "The invoice may be paid in person or by bank transfer.",
        "The old furniture must not be removed from this room.",
      ], "The instructions can to be downloaded as a PDF file.", 0, "The instructions can be downloaded as a PDF file.", "Use can be, without to. Do not use to after a modal in the passive."),
      question("modals-modals-passive-l2-r7", [
        "The correct answer might be revealed after the timer ends.",
        "All visitors must be accompanied by a member of staff.",
        "The package should not be opened until the recipient arrives.",
        "Can the spare key be left with the caretaker?",
      ], "The correct answer might be reveal after the timer ends.", 1, "The correct answer might be revealed after the timer ends.", "Use the past participle revealed. A modal passive is formed with modal + be + past participle."),
      question("modals-modals-passive-l2-r8", [
        "Should the broken lock be replaced before the office reopens?",
        "The delivery can be tracked through the company's website.",
        "The emergency number must be displayed near every telephone.",
        "The room may be reserved for a maximum of two hours.",
      ], "The emergency number must be displays near every telephone.", 2, "The emergency number must be displayed near every telephone.", "Use the past participle displayed. The verb after modal + be must be a past participle."),
      question("modals-modals-passive-l2-r9", [
        "The meeting should be postponed until the specialist arrives.",
        "The access code cannot be changed after it has been issued.",
        "The forms must be signed by a parent or guardian.",
        "Could the replacement parts be delivered this afternoon?",
      ], "The access code cannot be change after it has been issued.", 3, "The access code cannot be changed after it has been issued.", "Use the past participle changed after cannot be. A passive modal keeps be + past participle, including in negative forms."),
      question("modals-modals-passive-l2-r10", [
        "The medicine should be stored in a cool, dry place.",
        "The final decision may not be announced until Friday.",
        "Can the documents be scanned at the reception desk?",
        "All tools must be returned to the cabinet after use.",
      ], "The medicine should be store in a cool, dry place.", 4, "The medicine should be stored in a cool, dry place.", "Use the past participle stored. Use a past participle after should be."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use modal passives with perfect forms, reporting, and varied sentence structures.",
    items: [
      question("modals-modals-passive-l3-r1", [
        "The final report should have been reviewed by the director.",
        "The equipment must have been moved before the inspection began.",
        "The revised schedule may have been sent to the wrong group.",
        "The missing form could have been filed with the older records.",
      ], "The missing form could have been file with the older records.", 0, "The missing form could have been filed with the older records.", "Use the past participle filed. The perfect modal passive is modal + have been + past participle."),
      question("modals-modals-passive-l3-r2", [
        "The original documents might have been left at reception.",
        "The new safety rules must be explained to every employee.",
        "Should the broken equipment have been removed from the workshop?",
        "The order could have been delayed by the transport strike.",
      ], "Should the broken equipment have be removed from the workshop?", 1, "Should the broken equipment have been removed from the workshop?", "Use have been + past participle in the perfect modal passive. The perfect passive form is modal + have been + past participle."),
      question("modals-modals-passive-l3-r3", [
        "The message may have been deleted before anyone read it.",
        "Every applicant should be given a clear explanation of the process.",
        "The old bridge might be closed while the engineers inspect it.",
        "The new policy could have been announced at yesterday's meeting.",
      ], "The new policy could have been announces at yesterday's meeting.", 2, "The new policy could have been announced at yesterday's meeting.", "Use the past participle announced. After could have been, use a past participle."),
      question("modals-modals-passive-l3-r4", [
        "The results must have been checked before they were published.",
        "The damaged parcel should not have been opened by the courier during transit.",
        "The request may be considered at the next committee meeting.",
        "The staff can be asked to complete the survey online.",
      ], "The damaged parcel should not have been open by the courier during transit.", 3, "The damaged parcel should not have been opened by the courier during transit.", "Use the past participle opened after have been."),
      question("modals-modals-passive-l3-r5", [
        "The room could have been prepared before the visitors arrived.",
        "The additional fee may be charged at the end of the visit.",
        "The final copy should have been signed by both parties.",
        "These photographs must not be shared outside the project.",
      ], "The additional fee may to be charged at the end of the visit.", 4, "The additional fee may be charged at the end of the visit.", "Use may be + past participle charged. A simple modal passive uses modal + be + past participle."),
      question("modals-modals-passive-l3-r6", [
        "The appointment might have been cancelled because of the storm.",
        "Can the damaged parts be replaced without changing the whole unit?",
        "The old records should have been transferred to the archive.",
        "The final amount must be confirmed before the invoice is sent.",
      ], "Can the damaged parts be replace without changing the whole unit?", 0, "Can the damaged parts be replaced without changing the whole unit?", "Use the past participle replaced. A modal passive question uses modal + subject + be + past participle."),
      question("modals-modals-passive-l3-r7", [
        "The missing payment could have been recorded under another name.",
        "The safety notice may be displayed beside the entrance.",
        "The policy should have been explained before the contract was signed.",
        "The offices must be checked after the alarm has been set.",
      ], "The safety notice may be displays beside the entrance.", 1, "The safety notice may be displayed beside the entrance.", "Use the past participle displayed. The verb after may be must be a past participle."),
      question("modals-modals-passive-l3-r8", [
        "The invitation should have been delivered earlier this week.",
        "Could the meeting be recorded for colleagues who cannot attend?",
        "The windows might have been damaged by the hail.",
        "The final payment can be made through the secure portal.",
      ], "The windows might have been damage by the hail.", 2, "The windows might have been damaged by the hail.", "Use the past participle damaged. The perfect modal passive is modal + have been + past participle."),
      question("modals-modals-passive-l3-r9", [
        "The new access cards must have been activated before use.",
        "The first draft may be revised after the editor's comments.",
        "The missing records could have been destroyed by the fire.",
        "The faulty switch should be replaced by a qualified electrician.",
      ], "The missing records could have been destroy by the fire.", 3, "The missing records could have been destroyed by the fire.", "Use the past participle destroyed. Use modal + have been + past participle for a possible past event."),
      question("modals-modals-passive-l3-r10", [
        "The damaged parcels should be labelled before they are returned.",
        "The appointment may have been moved to a different day.",
        "All personal information must be protected by the organisation.",
        "The old equipment could be donated to a local school.",
      ], "The damaged parcels should be label before they are returned.", 4, "The damaged parcels should be labelled before they are returned.", "Use the past participle labelled. A modal passive uses be + past participle."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Apply modal passive forms precisely in formal, negative, and perfect constructions.",
    items: [
      question("modals-modals-passive-l4-r1", [
        "The confidential files must have been removed before the building was searched.",
        "The final recommendation should be supported by evidence from both studies.",
        "The error may have been caused by a fault in the backup system.",
        "The revised contract ought to be signed by the end of the week.",
      ], "The revised contract ought to been signed by the end of the week.", 1, "The revised contract ought to be signed by the end of the week.", "Ought to is followed by be + past participle in the passive. Use ought to be + past participle for a modal passive."),
      question("modals-modals-passive-l4-r2", [
        "The witness might have been asked to identify the vehicle.",
        "The application should have been completed before the deadline.",
        "The equipment cannot be used until the safety check is finished.",
        "The updated instructions may be distributed electronically.",
      ], "The application should have been completes before the deadline.", 2, "The application should have been completed before the deadline.", "Use the past participle completed after have been."),
      question("modals-modals-passive-l4-r3", [
        "The payment could have been processed under the wrong account.",
        "The area must not be entered while the chemical test is under way.",
        "The old records should have been preserved for the external review.",
        "The missing data may have been removed during the transfer.",
      ], "The missing data may have been remove during the transfer.", 3, "The missing data may have been removed during the transfer.", "Use the past participle removed. After may have been, use a past participle."),
      question("modals-modals-passive-l4-r4", [
        "The room should have been inspected before it was reopened.",
        "The change may be announced once every department has been informed.",
        "Can the final documents be checked by an independent reviewer?",
        "The shipment must have been delayed by the customs inspection.",
      ], "Can the final documents have be checked by an independent reviewer?", 4, "Can the final documents be checked by an independent reviewer?", "Use can + subject + be + past participle for a present request or possibility. Do not add have been unless asking about a possible past event."),
      question("modals-modals-passive-l4-r5", [
        "The revised safety procedure must have been approved by the board.",
        "The equipment might have been damaged during installation.",
        "All supporting documents should be attached to the application.",
        "The final decision could be delayed until the review is complete.",
      ], "The revised safety procedure must has been approved by the board.", 0, "The revised safety procedure must have been approved by the board.", "Use must have been + past participle. The perfect modal passive is modal + have been + past participle."),
      question("modals-modals-passive-l4-r6", [
        "The draft could be circulated after the legal team approves it.",
        "The original painting may have been damaged while it was being moved.",
        "The applicants should be notified of the outcome by email.",
        "The site must be secured before the inspection begins.",
      ], "The applicants should to be notified of the outcome by email.", 1, "The applicants should be notified of the outcome by email.", "Use should be + past participle, without to. A modal passive uses modal + be + past participle."),
      question("modals-modals-passive-l4-r7", [
        "The repair should have been completed before the shop reopened.",
        "The results might have been misinterpreted without the full report.",
        "The visitor's request must be considered by the supervisor.",
        "The samples could have been stored at the wrong temperature.",
      ], "The samples could have been store at the wrong temperature.", 2, "The samples could have been stored at the wrong temperature.", "Use the past participle stored. A perfect modal passive uses modal + have been + past participle."),
      question("modals-modals-passive-l4-r8", [
        "The doors cannot be locked while people are still inside.",
        "The final balance should have been paid before the keys were released.",
        "The warning may have been ignored by the person operating the machine.",
        "The missing pages must have been taken from the file deliberately.",
      ], "The missing pages must have been took from the file deliberately.", 3, "The missing pages must have been taken from the file deliberately.", "Use the past participle taken. Use modal + have been + past participle in the perfect passive."),
      question("modals-modals-passive-l4-r9", [
        "The personal data might have been exposed during the security breach.",
        "The instructions should be followed in the order shown.",
        "Can the damaged section be repaired without replacing the whole panel?",
        "The revised estimate may have been approved by the client.",
      ], "Can the damaged section be repair without replacing the whole panel?", 4, "Can the damaged section be repaired without replacing the whole panel?", "Use be + past participle repaired. A modal passive question uses modal + subject + be + past participle."),
      question("modals-modals-passive-l4-r10", [
        "The emergency exit should not be blocked during the event.",
        "The final figures must have been checked by a second accountant.",
        "The old equipment may be donated to a technical college.",
        "The application could have been rejected because a page was missing.",
      ], "The emergency exit should not be block during the event.", 0, "The emergency exit should not be blocked during the event.", "Use the past participle blocked. A negative modal passive uses modal + not + be + past participle."),
    ],
  },
];
