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

export const mustHaveToMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use must and have to for obligation, and mustn't for prohibition.",
    items: [
      question("modals-must-have-to-l1-r1", [
        "You must show your ticket before boarding the ferry.",
        "We have to leave the house early to catch the first bus.",
        "Visitors must keep their bags with them in the gallery.",
        "I have to finish this form before the office closes.",
      ], "She must to wear safety glasses in the workshop.", 0, "She must wear safety glasses in the workshop.", "Must is followed by the base verb without to."),
      question("modals-must-have-to-l1-r2", [
        "He has to check the pressure before starting the machine.",
        "I must remember to return these books by Friday.",
        "We have to bring photo identification to the appointment.",
        "Our neighbours has to move their car before the street is cleaned.",
      ], "Our neighbours have to move their car before the street is cleaned.", 1, "Our neighbours have to move their car before the street is cleaned.", "Use have to with a plural subject: our neighbours have to move their car."),
      question("modals-must-have-to-l1-r3", [
        "You mustn't touch the hot tray without oven gloves.",
        "Maya has to practise the piano before her lesson.",
        "The children must be quiet while the recording is playing.",
        "You don't have to bring a packed lunch; food is available here.",
      ], "You mustn't to touch the hot tray without oven gloves.", 2, "You mustn't touch the hot tray without oven gloves.", "Mustn't is followed by the base verb without to."),
      question("modals-must-have-to-l1-r4", [
        "We have to take the side road while the bridge is being repaired.",
        "You must switch off your phone during the performance.",
        "The staff mustn't use the lift during a fire alarm.",
        "He doesn't have to wear a tie at the office on Fridays.",
      ], "The staff mustn't uses the lift during a fire alarm.", 3, "The staff mustn't use the lift during a fire alarm.", "Mustn't is followed by the base verb use, not uses."),
      question("modals-must-have-to-l1-r5", [
        "You have to sign the visitor book at the front desk.",
        "She must speak to the manager before changing the order.",
        "We mustn't leave bicycles in front of the emergency exit.",
        "Students don't have to wear uniforms at this college.",
      ], "He have to pay for the replacement key at reception.", 4, "He have to pay for the replacement key at reception.", "With he, use has to: He has to pay for the replacement key."),
      question("modals-must-have-to-l1-r6", [
        "The new members must read the safety notice before entering.",
        "She has to collect the parcel from the post office today.",
        "You mustn't park beside the entrance to the ambulance station.",
        "We don't have to finish the whole book before the discussion.",
      ], "They musts bring their own notebooks to the training session.", 0, "They musts bring their own notebooks to the training session.", "Use must with all subjects: They must bring their own notebooks."),
      question("modals-must-have-to-l1-r7", [
        "I have to charge my phone before the long journey.",
        "You mustn't leave wet shoes on the wooden floor.",
        "The caretaker must lock the gates after the last class.",
        "Does your sister have to work this Saturday?",
      ], "Does your sister has to work this Saturday?", 1, "Does your sister have to work this Saturday?", "After does, use have to in the base form: Does your sister have to work?"),
      question("modals-must-have-to-l1-r8", [
        "We must keep the original receipt in case we need to return the item.",
        "Visitors have to check in at the security desk.",
        "You don't have to book a place for the free lecture.",
        "The driver has to wear a reflective jacket after dark.",
      ], "You don't have to to book a place for the free lecture.", 2, "You don't have to book a place for the free lecture.", "Use have to once after don't: You don't have to book."),
      question("modals-must-have-to-l1-r9", [
        "You mustn't feed the birds near the swimming pool.",
        "Do we have to bring our own towels to the campsite?",
        "He must be home before the streetlights come on.",
        "She has to check the figures before sending the invoice.",
      ], "She has to checks the figures before sending the invoice.", 3, "She has to check the figures before sending the invoice.", "After has to, use the base verb check."),
      question("modals-must-have-to-l1-r10", [
        "He must take the medicine with food, according to the label.",
        "They have to wait outside until the caretaker arrives.",
        "You mustn't use the rear staircase while it is being repaired.",
        "I don't have to attend the morning briefing today.",
      ], "The visitors must to leave their coats in the cloakroom.", 4, "The visitors must to leave their coats in the cloakroom.", "Must is followed by the base verb leave, without to."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Distinguish obligation from lack of necessity, and form questions and negatives with have to.",
    items: [
      question("modals-must-have-to-l2-r1", [
        "You don't have to print the form; the office accepts digital copies.",
        "We must keep the archive door closed while the alarm is being tested.",
        "She has to take the earlier train because her shift begins at seven.",
        "He doesn't has to attend the meeting if he has already sent his report.",
      ], "Does he have to submit the expense claim before the end of the month?", 1, "He doesn't have to attend the meeting if he has already sent his report.", "After doesn't, use have to in the base form. Doesn't have to means there is no obligation."),
      question("modals-must-have-to-l2-r2", [
        "All staff must wear a badge while they are in the laboratory.",
        "The children mustn't enter the storage room without an adult.",
        "I have to check the dates before confirming the reservation.",
        "Do you have to wear protective shoes in this part of the building?",
      ], "The children mustn't to enter the storage room without an adult.", 2, "The children mustn't enter the storage room without an adult.", "Mustn't is followed by the base verb enter, without to."),
      question("modals-must-have-to-l2-r3", [
        "Does the delivery driver have to use the rear entrance?",
        "You mustn't share your password with anyone, including a colleague.",
        "We have to renew the permit before the end of the year.",
        "She doesn't have to stay late because the report is already finished.",
      ], "Does the delivery driver has to use the rear entrance?", 3, "Does the delivery driver have to use the rear entrance?", "Use have to after does: Does the driver have to use the rear entrance?"),
      question("modals-must-have-to-l2-r4", [
        "You have to book in advance if you want a seat near the stage.",
        "She must remember to save a copy of the updated file.",
        "We mustn't leave the equipment switched on overnight.",
        "He doesn't have to wear a jacket for the informal reception.",
      ], "He doesn't have to wears a jacket for the informal reception.", 4, "He doesn't have to wear a jacket for the informal reception.", "After doesn't have to, use the base verb wear."),
      question("modals-must-have-to-l2-r5", [
        "Do the students have to bring their own calculators to the exam?",
        "The technician has to restart the server after installing the update.",
        "You mustn't take photographs in the room where the documents are kept.",
        "We don't have to leave until the final speaker has finished.",
      ], "My brother don't have to work on public holidays at his new job.", 0, "My brother don't have to work on public holidays at his new job.", "With my brother, use doesn't: My brother doesn't have to work on public holidays."),
      question("modals-must-have-to-l2-r6", [
        "She mustn't leave the key in the outside lock overnight.",
        "Does the caretaker have to check every room before locking the building?",
        "They have to wear ear protection near the machinery.",
        "We don't have to bring food because lunch is included in the ticket.",
      ], "Has the caretaker to check every room before locking the building?", 1, "Does the caretaker have to check every room before locking the building?", "Form a question with does + subject + have to: Does the caretaker have to check?"),
      question("modals-must-have-to-l2-r7", [
        "Employees must keep customer records in the locked cabinet.",
        "You mustn't use the emergency phone for general enquiries.",
        "He has to collect the signed forms from the reception desk.",
        "We don't have to finish the repairs before the inspection tomorrow.",
      ], "You mustn't to use the emergency phone for general enquiries.", 2, "You mustn't use the emergency phone for general enquiries.", "Mustn't is followed directly by the base verb use."),
      question("modals-must-have-to-l2-r8", [
        "The council has to inspect the building before it can reopen.",
        "Do we have to wait here until someone brings the key?",
        "She must follow the instructions printed on the label.",
        "You don't have to buy a separate ticket for the evening talk.",
      ], "Must we to wait here until someone brings the key?", 3, "Do we have to wait here until someone brings the key?", "Use do + subject + have to to ask about an external requirement."),
      question("modals-must-have-to-l2-r9", [
        "Does your team have to work from the temporary office this week?",
        "I must send the signed agreement before the offer expires.",
        "He has to remember the new alarm code before Friday.",
        "The visitors don't have to remove their shoes at this entrance.",
      ], "He has to remembers the new alarm code before Friday.", 4, "He has to remember the new alarm code before Friday.", "After has to, use the base verb remember."),
      question("modals-must-have-to-l2-r10", [
        "You mustn't enter the workshop while the warning light is on.",
        "We have to replace the filter every three months.",
        "Do I have to sign both copies of this document?",
        "She doesn't have to bring a laptop; one is provided.",
      ], "Do I have to signs both copies of this document?", 0, "Do I have to sign both copies of this document?", "After do I have to, use the base form sign."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use had to for past obligations, will have to for future requirements, and must for strong deductions.",
    items: [
      question("modals-must-have-to-l3-r1", [
        "We had to cancel the picnic because the field was flooded.",
        "The lights are on, so someone must be inside the building.",
        "They will have to submit a new application before the deadline.",
        "You mustn't leave the equipment outside while the storm is approaching.",
      ], "Yesterday, I must stay late to help finish the inventory.", 2, "Yesterday, I had to stay late to help finish the inventory.", "Use had to for an obligation in the past; must does not normally have a past form."),
      question("modals-must-have-to-l3-r2", [
        "The road is closed, so we will have to take the longer route.",
        "She must have the correct key; the door has just opened.",
        "He must be exhausted after working through the night.",
        "I had to explain the delay to the customers yesterday.",
      ], "He must to be exhausted after working through the night.", 3, "He must be exhausted after working through the night.", "Must is followed by the base form be, without to."),
      question("modals-must-have-to-l3-r3", [
        "The office had to close early when the heating system failed.",
        "You mustn't use the lift while the fire alarm is being checked.",
        "They will have to provide proof of address when they register.",
        "She must have a copy of the new schedule in her bag.",
      ], "She must has a copy of the new schedule in her bag.", 4, "She must have a copy of the new schedule in her bag.", "Must is followed by the base verb have, not has."),
      question("modals-must-have-to-l3-r4", [
        "The team will have to repeat the test after replacing the sensor.",
        "He must be at the station already; his train left twenty minutes ago.",
        "We had to walk the last kilometre because the road was blocked.",
        "You mustn't leave the samples in direct sunlight.",
      ], "You mustn't to leave the samples in direct sunlight.", 0, "You mustn't leave the samples in direct sunlight.", "Mustn't is followed by the base verb leave, without to."),
      question("modals-must-have-to-l3-r5", [
        "I had to call the office twice before anyone answered.",
        "This must be the correct entrance; the sign has the same number as our invitation.",
        "You will have to renew your membership before using the pool again.",
        "The students must bring their own headphones for the listening test.",
      ], "The delivery driver had to checks every parcel against the list yesterday.", 1, "The delivery driver had to check every parcel against the list yesterday.", "After had to, use the base verb check."),
      question("modals-must-have-to-l3-r6", [
        "The laboratory must be empty during the ventilation test.",
        "She had to change trains at the central station last night.",
        "The replacement part may take a week, so we will have to wait.",
        "We mustn't discuss the confidential results outside the review team.",
      ], "The laboratory must to be empty during the ventilation test.", 2, "The laboratory must be empty during the ventilation test.", "Must is followed by the base verb be, without to."),
      question("modals-must-have-to-l3-r7", [
        "You must submit the original form before the application can be processed.",
        "They had to postpone the match when the field became unsafe.",
        "Does the new caretaker have to lock the side entrance as well?",
        "The courier will have to return tomorrow to collect the signed package.",
      ], "The courier will has to return tomorrow to collect the signed package.", 3, "The courier will have to return tomorrow to collect the signed package.", "After will, use have to: will have to return."),
      question("modals-must-have-to-l3-r8", [
        "The results must be accurate; both laboratories reached the same conclusion.",
        "We will have to leave before six to avoid the road closures.",
        "The inspector had to check every window before approving the building.",
        "She doesn't have to attend the second interview if she is unavailable.",
      ], "The inspector had to checks every window before approving the building.", 4, "The inspector had to check every window before approving the building.", "After had to, use the base verb check."),
      question("modals-must-have-to-l3-r9", [
        "They had to move the meeting online because the hall was unavailable.",
        "You mustn't share the access code with anyone outside the project.",
        "The next group will have to wait until the equipment has cooled.",
        "He must know why the order has not arrived yet.",
      ], "He must to know why the order has not arrived yet.", 0, "He must know why the order has not arrived yet.", "Must is followed by the base verb know, without to."),
      question("modals-must-have-to-l3-r10", [
        "The caretaker must be in the office; I can see the light under the door.",
        "I had to borrow a charger because my phone battery was empty.",
        "They will have to make a decision before the lease expires.",
        "You mustn't use the staff entrance after the building has closed.",
      ], "Yesterday, I must stay late to help finish the inventory.", 1, "Our team will have to repeat the inspection next month.", "After will, use have to: will have to repeat."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Distinguish past obligation from deduction, and use must have, had to, needn't have and didn't have to accurately.",
    items: [
      question("modals-must-have-to-l4-r1", [
        "She must have left the receipt in the folder with the warranty.",
        "The staff had to evacuate the building when the alarm sounded.",
        "You needn't have booked a taxi; the hotel shuttle was still running.",
        "We didn't have to pay for the repair because it was covered by the guarantee.",
      ], "The alarm sounded at midnight, so the night guard must leave the building.", 3, "The alarm sounded at midnight, so the night guard had to leave the building.", "Use had to for a past obligation. Must have + past participle expresses a deduction about the past."),
      question("modals-must-have-to-l4-r2", [
        "The technician must have replaced the wrong cable; the fault is still there.",
        "The visitors mustn't touch the display while the conservation work is under way.",
        "You don't have to respond today if you need more time to review the proposal.",
        "The team had to repeat the measurements after finding an error in the first set.",
      ], "The visitors mustn't to touch the display while the conservation work is under way.", 4, "The visitors mustn't touch the display while the conservation work is under way.", "Mustn't is followed by the base verb touch, without to."),
      question("modals-must-have-to-l4-r3", [
        "The invoice must have been sent to the wrong department.",
        "We needn't have brought extra chairs; the room was already set up.",
        "Does the report have to include a summary of the interview data?",
        "The sample must have been contaminated during transport because the seal was broken.",
      ], "The sample must have contaminate during transport because the seal was broken.", 0, "The sample must have been contaminated during transport because the seal was broken.", "Use must have been + past participle for a deduction about a past event."),
      question("modals-must-have-to-l4-r4", [
        "The staff will have to complete the new security training by June.",
        "He must be the person who called earlier; he has the same accent.",
        "You didn't have to attend the briefing, but you came anyway.",
        "She must have forgotten that the office closes at four on Fridays.",
      ], "She must has forgotten that the office closes at four on Fridays.", 1, "She must have forgotten that the office closes at four on Fridays.", "Must is followed by the base verb have in this deduction."),
      question("modals-must-have-to-l4-r5", [
        "I had to give a detailed account of the damage to the insurance company.",
        "The lights are off, so the caretaker must have locked the building.",
        "They needn't have printed the forms; digital copies would have been accepted.",
        "We don't have to make a final decision until the legal review is complete.",
      ], "The visitor must have to show identification at the desk yesterday.", 2, "The visitor had to show identification at the desk yesterday.", "Use had to for an obligation in the past. Must have + past participle is used for a deduction, not a past requirement."),
      question("modals-must-have-to-l4-r6", [
        "You mustn't discard the receipt until the refund has been processed.",
        "The package must have been delayed by the severe weather.",
        "She didn't have to stay after the presentation, but she chose to help.",
        "The inspector had to review every document before signing the approval.",
      ], "You mustn't have to submit another copy if the first one was received.", 3, "You don't have to submit another copy if the first one was received.", "Use don't have to to say an action is unnecessary. Mustn't means the action is prohibited."),
      question("modals-must-have-to-l4-r7", [
        "The door must have been left open during the delivery.",
        "You mustn't share the draft until the authors have approved it.",
        "The company will have to change its schedule if the supplier is late.",
        "We needn't have booked two rooms; one large room was available.",
      ], "The company will have to changes its schedule if the supplier is late.", 4, "The company will have to change its schedule if the supplier is late.", "After will have to, use the base verb change."),
      question("modals-must-have-to-l4-r8", [
        "They had to interview every applicant before selecting a candidate.",
        "The missing data must have been removed during the system update.",
        "Do we have to submit both copies, or is one enough?",
        "She cannot have seen the revised notice; it was posted this morning.",
      ], "She mustn't to have seen the revised notice; it was posted this morning.", 0, "She cannot have seen the revised notice; it was posted this morning.", "For a negative deduction about the past, use cannot have + past participle. Mustn't expresses prohibition, not deduction."),
      question("modals-must-have-to-l4-r9", [
        "He must have misread the address because the parcel went to another town.",
        "We didn't have to wait long because the next bus arrived quickly.",
        "The staff had to work from home while the office was being repaired.",
        "You must keep the original file in case the system needs to be restored.",
      ], "You must to keep the original file in case the system needs to be restored.", 1, "You must keep the original file in case the system needs to be restored.", "Must is followed directly by the base verb keep."),
      question("modals-must-have-to-l4-r10", [
        "The team must have misunderstood the revised instructions.",
        "She didn't have to pay for the extra luggage because her ticket included it.",
        "We will have to present the results to the board next week.",
        "The visitor must has to register at reception before entering the lab.",
      ], "The visitor has to register at reception before entering the lab.", 2, "The visitor has to register at reception before entering the lab.", "Have to expresses an external requirement. Must have to is not used for this present obligation."),
    ],
  },
];
