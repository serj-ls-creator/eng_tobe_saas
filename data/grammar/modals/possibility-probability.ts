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

export const possibilityProbabilityMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use may, might, and could to talk about present and future possibility.",
    items: [
      question("modals-possibility-probability-l1-r1", [
        "It may rain later, so take a light jacket.",
        "The parcel might arrive before the office closes.",
        "We could visit the new gallery after lunch.",
        "She might be at the library this afternoon.",
      ], "She might to be at the library this afternoon.", 0, "She might be at the library this afternoon.", "Might is followed directly by the base verb be. Do not use to after a modal verb."),
      question("modals-possibility-probability-l1-r2", [
        "The train could be delayed by the heavy snow.",
        "They may stay with us during the school holidays.",
        "I might see the doctor after work if the pain continues.",
        "Our guests could arrive earlier than expected.",
      ], "Our guests could arrives earlier than expected.", 1, "Our guests could arrive earlier than expected.", "Could is followed by the base verb arrive. Use the base form after could."),
      question("modals-possibility-probability-l1-r3", [
        "The café may be busy because there is a concert nearby.",
        "He could have the spare key in his desk drawer.",
        "We might need another hour to finish the repairs.",
        "The manager may call you with an update this evening.",
      ], "He could to have the spare key in his desk drawer.", 2, "He could have the spare key in his desk drawer.", "Could is followed by the base verb have, without to. A modal verb is followed directly by a base verb."),
      question("modals-possibility-probability-l1-r4", [
        "Mina could join the walking tour if she finishes her shift early.",
        "The missing file might be in the archive folder.",
        "This route may take longer because of the roadworks.",
        "You may need an umbrella before you get back home.",
      ], "You may needs an umbrella before you get back home.", 3, "You may need an umbrella before you get back home.", "May is followed by the base verb need. Modal verbs do not take an -s ending on the following verb."),
      question("modals-possibility-probability-l1-r5", [
        "There might be a quieter table near the back of the café.",
        "I could help with the posters if you are short of time.",
        "The new timetable may reduce the number of late arrivals.",
        "The shop may stay open for an extra hour tonight.",
      ], "The new timetable may to reduce the number of late arrivals.", 4, "The new timetable may reduce the number of late arrivals.", "May is followed directly by reduce. Do not add to after may."),
      question("modals-possibility-probability-l1-r6", [
        "Could the noise come from the building work next door?",
        "The package might be waiting at the reception desk.",
        "They may choose a different venue for the ceremony.",
        "We could take the earlier bus if everyone is ready.",
      ], "They may chooses a different venue for the ceremony.", 0, "They may choose a different venue for the ceremony.", "May is followed by the base verb choose. The verb after may does not take an -s ending."),
      question("modals-possibility-probability-l1-r7", [
        "She may be able to join the call after her appointment.",
        "The museum might close early on public holidays.",
        "This key could open the storage room downstairs.",
        "He may know someone who can repair the old radio.",
      ], "The museum might closes early on public holidays.", 1, "The museum might close early on public holidays.", "Might is followed by the base verb close. Use the base form after might."),
      question("modals-possibility-probability-l1-r8", [
        "We could meet near the station if that is more convenient.",
        "It may be colder in the hills than it is in town.",
        "The caretaker might unlock the side door for us.",
        "I might have enough time to stop at the post office.",
      ], "The caretaker might to unlock the side door for us.", 2, "The caretaker might unlock the side door for us.", "Might is followed directly by unlock. Do not use to after might."),
      question("modals-possibility-probability-l1-r9", [
        "The letter could be from the university admissions office.",
        "You may want to keep a copy of the confirmation email.",
        "This medicine might cause drowsiness, so read the label.",
        "The visitors may want to see the upstairs exhibition.",
      ], "The visitors may wants to see the upstairs exhibition.", 3, "The visitors may want to see the upstairs exhibition.", "May is followed by the base verb want. Use the base form after may, even with a plural subject."),
      question("modals-possibility-probability-l1-r10", [
        "Could the delivery arrive before the final collection today?",
        "The restaurant might have a table available at eight.",
        "We may need to change platforms at the next station.",
        "She could know the answer because she wrote the report.",
      ], "She could to know the answer because she wrote the report.", 4, "She could know the answer because she wrote the report.", "Could is followed directly by know. Do not add to after could."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Distinguish possibility from certainty and use probability expressions accurately.",
    items: [
      question("modals-possibility-probability-l2-r1", [
        "The lights are on, so someone may still be in the office.",
        "This could well be the copy we were looking for.",
        "The guests might not find the entrance if the sign is covered.",
        "It is possible that the meeting will finish before noon.",
      ], "It is possible that the meeting will to finish before noon.", 1, "It is possible that the meeting will finish before noon.", "Will is followed by the base verb finish. After will, use the base form of the verb."),
      question("modals-possibility-probability-l2-r2", [
        "She is likely to arrive after the first speaker has started.",
        "The blue folder may contain the original receipts.",
        "They could be delayed if the connecting train is late.",
        "He might be the person who left the message at reception.",
      ], "He might is the person who left the message at reception.", 2, "He might be the person who left the message at reception.", "Might is followed by the base verb be. A modal verb is followed by a base verb, not a finite verb form."),
      question("modals-possibility-probability-l2-r3", [
        "The road may be closed while the crews remove the fallen tree.",
        "There is a chance that the final match will be postponed.",
        "You could find the spare batteries in the top drawer.",
        "Our neighbours are likely to have heard the announcement.",
      ], "You could to find the spare batteries in the top drawer.", 3, "You could find the spare batteries in the top drawer.", "Could is followed directly by find. Do not put to after could."),
      question("modals-possibility-probability-l2-r4", [
        "It might take two days for the paint to dry completely.",
        "The cause of the fault could be a loose connection.",
        "This email may be a response to your earlier request.",
        "The team is likely to finish the inspection before five.",
      ], "The team is likely finish the inspection before five.", 4, "The team is likely to finish the inspection before five.", "Likely is followed by to + base verb in this pattern. Use be likely to + base verb."),
      question("modals-possibility-probability-l2-r5", [
        "The small key might fit the lock on the garden shed.",
        "They are unlikely to reach the campsite before dark.",
        "The final cost could be higher if extra materials are needed.",
        "May I have misunderstood the date on the invitation?",
      ], "The small key might fits the lock on the garden shed.", 0, "The small key might fit the lock on the garden shed.", "Might is followed by the base verb fit. Do not add an -s ending after a modal."),
      question("modals-possibility-probability-l2-r6", [
        "The photograph could show the old station before it was rebuilt.",
        "She may not have seen the updated timetable yet.",
        "It is possible that the courier will arrive this evening.",
        "You might want to ask the guide about the local history.",
      ], "It is possible that the courier will arrives this evening.", 1, "It is possible that the courier will arrive this evening.", "Will is followed by the base verb arrive. Use the base form after will."),
      question("modals-possibility-probability-l2-r7", [
        "He may be able to repair the hinge with a new screw.",
        "The results are likely to appear on the website tomorrow.",
        "Could the caller be waiting for a reply from the manager?",
        "It is possible that the package was sent to the wrong branch.",
      ], "The package is possible to have been sent to the wrong branch.", 2, "It is possible that the package was sent to the wrong branch.", "Use it is possible that + clause, or the package may have been sent. Possible does not take the pattern be possible to have in this meaning."),
      question("modals-possibility-probability-l2-r8", [
        "There could be another explanation for the missing payment.",
        "It is likely that the new route will save us some time.",
        "The shop may not open until the delivery has arrived.",
        "We are likely to finish the work before the deadline.",
      ], "We are possible to finish the work before the deadline.", 3, "We are likely to finish the work before the deadline.", "Use be likely to + verb for a probable outcome. People are likely to do something; possible is not used in this structure."),
      question("modals-possibility-probability-l2-r9", [
        "The missing page could be attached to the back of the report.",
        "It is possible that the speaker will answer questions afterward.",
        "A delay is likely if the road remains closed.",
        "The new assistant might know where the spare keys are kept.",
      ], "The new assistant might knows where the spare keys are kept.", 4, "The new assistant might know where the spare keys are kept.", "Might is followed by the base verb know. A modal verb does not take an -s ending on the following verb."),
      question("modals-possibility-probability-l2-r10", [
        "This could be the correct address, but we should check the postcode.",
        "The train may stop at the smaller station during the weekend.",
        "The museum is unlikely to be crowded on a rainy Tuesday.",
        "There is a good chance that she will join us after work.",
      ], "The train may to stop at the smaller station during the weekend.", 0, "The train may stop at the smaller station during the weekend.", "May is followed by the base verb stop. Do not use to after may."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use modal perfect forms to make deductions and discuss past possibilities.",
    items: [
      question("modals-possibility-probability-l3-r1", [
        "The package might have been left with the neighbour next door.",
        "He may have forgotten to attach the final page to the email.",
        "They could have taken the earlier train without telling us.",
        "She might have left her notebook in the classroom.",
      ], "She might has left her notebook in the classroom.", 1, "She might have left her notebook in the classroom.", "Might have is followed by the past participle left. Use might have + past participle to express a past possibility."),
      question("modals-possibility-probability-l3-r2", [
        "The noise may have come from the ventilation system.",
        "You could have gone to the wrong platform if you followed the old signs.",
        "The visitors might have misunderstood the meeting time.",
        "The missing receipt could have been filed with last month's records.",
      ], "You could have to the wrong platform if you followed the old signs.", 2, "You could have gone to the wrong platform if you followed the old signs.", "Could have is followed by the past participle gone. Use could have + past participle for a past possibility."),
      question("modals-possibility-probability-l3-r3", [
        "They may have been waiting at the other entrance.",
        "The stain could have come from the leaking pipe above the ceiling.",
        "He might have read the instructions too quickly and missed a step.",
        "The witness may have seen the vehicle leave the car park.",
      ], "He might have to the instructions too quickly and missed a step.", 3, "He might have read the instructions too quickly and missed a step.", "Might have is followed by the past participle read. Use the past participle after might have."),
      question("modals-possibility-probability-l3-r4", [
        "The caretaker could have locked the side gate before going home.",
        "The parcel may have been sent to the old address by mistake.",
        "She might have left her glasses in the taxi.",
        "We could have chosen a quieter hotel near the park.",
      ], "We could have chose a quieter hotel near the park.", 4, "We could have chosen a quieter hotel near the park.", "Could have is followed by the past participle chosen. Use chosen, not the simple past chose, after could have."),
      question("modals-possibility-probability-l3-r5", [
        "The caller may have misunderstood the instructions on the voicemail.",
        "It might have snowed overnight; the cars are covered in white.",
        "They could have missed the turn because the sign was hidden.",
        "The keys may have fallen behind the cabinet.",
      ], "The caller may has misunderstood the instructions on the voicemail.", 0, "The caller may have misunderstood the instructions on the voicemail.", "May have is followed by the past participle misunderstood. Use may have + past participle for a past possibility."),
      question("modals-possibility-probability-l3-r6", [
        "She could have gone to the wrong room because the signs were unclear.",
        "The manager might have sent the updated file to the wrong group.",
        "A courier may have collected the return package this morning.",
        "The power cut could have damaged the old computer.",
      ], "She could have to the wrong room because the signs were unclear.", 1, "She could have gone to the wrong room because the signs were unclear.", "Could have is followed by the past participle gone. Use the past participle after could have."),
      question("modals-possibility-probability-l3-r7", [
        "The medicine may have caused the rash, but a doctor should assess it.",
        "He might have known about the change before the announcement.",
        "The documents could have been damaged during the move.",
        "They may have taken a different route to avoid the traffic.",
      ], "He might have knew about the change before the announcement.", 2, "He might have known about the change before the announcement.", "Might have is followed by the past participle known. Use the past participle after might have."),
      question("modals-possibility-probability-l3-r8", [
        "The wind could have blown the sign down during the night.",
        "The guests may have missed the email about the venue change.",
        "The technician might have to replace the damaged cable.",
        "It may have been a delivery error rather than a billing issue.",
      ], "It may have be a delivery error rather than a billing issue.", 3, "It may have been a delivery error rather than a billing issue.", "May have is followed by been before a noun phrase. Use may have been to make a deduction about a past state."),
      question("modals-possibility-probability-l3-r9", [
        "The storm may have damaged the fence beside the footpath.",
        "We could have left the folder in the meeting room.",
        "The old clock might have stopped when the battery ran out.",
        "She may have forgotten to include the attachment in her message.",
      ], "She may have forgot to include the attachment in her message.", 4, "She may have forgotten to include the attachment in her message.", "May have is followed by the past participle forgotten. Use the past participle after may have."),
      question("modals-possibility-probability-l3-r10", [
        "They may have been given the wrong room number at reception.",
        "The driver could have taken the bypass to avoid the roadworks.",
        "He might have seen the notice on the door before entering.",
        "The error may have resulted from an outdated version of the file.",
      ], "The driver could has taken the bypass to avoid the roadworks.", 0, "The driver could have taken the bypass to avoid the roadworks.", "Could have is followed by the past participle taken. Use could have + past participle for a possible past action."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Distinguish possibility from deduction and use negative and perfect modal forms precisely.",
    items: [
      question("modals-possibility-probability-l4-r1", [
        "The parcel can't have been delivered to this building; the address is different.",
        "She must have taken the earlier train because her seat is already empty.",
        "The figures may well change once the final invoices are included.",
        "They can't have gone through the main entrance; it was locked all evening.",
      ], "They can't have went through the main entrance; it was locked all evening.", 1, "They can't have gone through the main entrance; it was locked all evening.", "Can't have is followed by the past participle gone. Use can't have + past participle for a negative deduction about the past."),
      question("modals-possibility-probability-l4-r2", [
        "He can't be the person who called; he was with us at the time.",
        "The missing file might have been deleted during the update.",
        "You can't have left the lights on; the caretaker just switched them off.",
        "It is highly likely that the road will reopen by Friday.",
      ], "You mustn't have leave the lights on; the caretaker just switched them off.", 2, "You can't have left the lights on; the caretaker just switched them off.", "Use can't have for a negative deduction about a past action. Mustn't expresses prohibition; can't have expresses that a past action was impossible or very unlikely."),
      question("modals-possibility-probability-l4-r3", [
        "The manager may have been informed before the rest of the staff.",
        "It can't be the right key because it does not fit the lock.",
        "They could well have chosen the northern route to avoid the tunnel.",
        "The alarm must have been triggered by the vibration from the work nearby.",
      ], "The alarm must has been triggered by the vibration from the work nearby.", 3, "The alarm must have been triggered by the vibration from the work nearby.", "Must have is followed by been in this passive deduction. Use must have + past participle to make a strong deduction about the past."),
      question("modals-possibility-probability-l4-r4", [
        "She may not have received the message because her phone was switched off.",
        "There is little chance that the shop will be open after midnight.",
        "The evidence could suggest that the door was already damaged.",
        "He might not have heard the announcement over the noise.",
      ], "He might not to have heard the announcement over the noise.", 4, "He might not have heard the announcement over the noise.", "Might not have is followed by the past participle heard. Use might not have + past participle for a negative past possibility."),
      question("modals-possibility-probability-l4-r5", [
        "The witness could have seen the vehicle, but the view was partly blocked.",
        "The office may not be open yet; the lights are still off.",
        "That can't be the correct total because two invoices are missing.",
        "The technician must have disconnected the backup battery first.",
      ], "The technician must to have disconnected the backup battery first.", 0, "The technician must have disconnected the backup battery first.", "Must have is followed by the past participle disconnected. Do not use to after must in a deduction."),
      question("modals-possibility-probability-l4-r6", [
        "The stain might have been caused by the cleaning product.",
        "The receipt can't have been printed at this branch; the printer was broken.",
        "The new schedule may well reduce the waiting time for customers.",
        "She must be the person who reserved the room; her name is on the booking.",
      ], "The new schedule may well to reduce the waiting time for customers.", 1, "The new schedule may well reduce the waiting time for customers.", "May well is followed by the base verb reduce. Use may well + base verb to say that something is quite likely."),
      question("modals-possibility-probability-l4-r7", [
        "They might have been waiting at the wrong platform after the announcement.",
        "The message could have come from the automated booking system.",
        "The lights are on upstairs, so the caretaker must be in the building.",
        "There is a strong possibility that the venue will change next year.",
      ], "The lights are on upstairs, so the caretaker must to be in the building.", 2, "The lights are on upstairs, so the caretaker must be in the building.", "Must is followed by the base verb be. Use must + base verb for a strong present deduction."),
      question("modals-possibility-probability-l4-r8", [
        "It is unlikely that the courier will arrive before the office opens.",
        "The missing page may have fallen out when the folder was moved.",
        "He could possibly have mistaken the date on the new notice.",
        "The documents can't have been signed by the same person; the signatures differ.",
      ], "The documents can't have be signed by the same person; the signatures differ.", 3, "The documents can't have been signed by the same person; the signatures differ.", "Can't have is followed by been + past participle in the passive. Use can't have been + past participle for a negative deduction about a past event."),
      question("modals-possibility-probability-l4-r9", [
        "The delay might have been caused by a signal failure outside the city.",
        "This must be the correct address; it matches the one on the invoice.",
        "They may have to stay overnight if the last train is cancelled.",
        "She can't have taken the spare key because it is still on the hook.",
      ], "She can't have took the spare key because it is still on the hook.", 4, "She can't have taken the spare key because it is still on the hook.", "Can't have is followed by the past participle taken. Use the past participle after can't have."),
      question("modals-possibility-probability-l4-r10", [
        "The caller might not have known that the office had moved.",
        "Could the missing payment have been recorded under another reference?",
        "That can't have been the final version; several sections are still blank.",
        "It is possible that the supplier may change the delivery date.",
      ], "It is possible that the supplier may to change the delivery date.", 0, "It is possible that the supplier may change the delivery date.", "May is followed by the base verb change. Do not use to after may."),
    ],
  },
];
