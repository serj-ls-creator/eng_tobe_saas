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

export const differentGerundInfinitiveMeaningsMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Distinguish between stopping an activity and stopping in order to do something, and between remembering past or future actions.",
    items: [
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l1-r1", [
        "After years of smoking, Dad stopped smoking last spring.",
        "We stopped to ask a passer-by for directions to the museum.",
        "I remember locking the back door before we left the house.",
        "Remember to bring your swimming kit to school tomorrow.",
      ], "He wanted to give up coffee, so he stopped to drink it every morning.", 0, "He wanted to give up coffee, so he stopped drinking it every morning.", "Stop + gerund means quit an activity. Stop + to-infinitive means pause another activity in order to do something."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l1-r2", [
        "She stopped to tie her shoe before crossing the busy street.",
        "I will never forget meeting my first English teacher.",
        "He forgot to post the letter, so it is still on his desk.",
        "My cousin stopped to take a picture of the fireworks.",
      ], "They remember to saw the fireworks from the bridge last year.", 1, "They remember seeing the fireworks from the bridge last year.", "Remember + gerund means recall a past experience. Remember + to-infinitive means not forget a task."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l1-r3", [
        "Please remember to turn off the oven before you leave.",
        "The receptionist stopped to answer the phone during lunch.",
        "I clearly remember locking the window before the storm began.",
        "She forgot to bring her keys, so she had to wait outside.",
      ], "He remembers to met the new neighbours at the party last Friday.", 2, "He remembers meeting the new neighbours at the party last Friday.", "Remember + gerund refers to a past event recalled from memory; remember + to-infinitive refers to a task to do."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l1-r4", [
        "We stopped to take a photograph of the old lighthouse.",
        "She forgot meeting the actor, although they had spoken for an hour.",
        "I remembered to call the dentist, so the appointment is booked.",
        "The baker stopped to explain how the dough was prepared.",
      ], "He stopped to eat sweets because he was trying to cut down on sugar.", 3, "He stopped eating sweets because he was trying to cut down on sugar.", "Stop + gerund means give up an activity. Stop + to-infinitive means pause for that purpose."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l1-r5", [
        "I remember meeting Sam at the station, though I cannot recall what we discussed.",
        "She stopped to check the map before choosing a path.",
        "He forgot to lock the shed, and it was open all night.",
        "Remember to save your work before closing the programme.",
      ], "I remember to locking the shed last night; I can still picture turning the key.", 4, "I remember locking the shed last night; I can still picture turning the key.", "Remember + gerund means recall a completed past action. Remember + to-infinitive means remember a duty or task."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l1-r6", [
        "The driver stopped to let a family of ducks cross the road.",
        "Maya stopped checking her messages during dinner to be more present.",
        "I forgot to charge the camera, so its battery is empty.",
        "She forgot to bring the guidebook, so she borrowed one at the entrance.",
      ], "They remember to visited the castle when they were children.", 0, "They remember visiting the castle when they were children.", "Remember + gerund refers to recalling a past experience; remember + to-infinitive is about a task that must be done."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l1-r7", [
        "She stopped to speak to the caretaker on her way upstairs.",
        "I forgot to feed the neighbour's cat on Thursday, so I bought cat food on my way home.",
        "He stopped eating late-night snacks after his doctor advised him to change his routine.",
        "We forgot to reserve a table, so the restaurant was full when we arrived.",
      ], "I remember to feed the neighbour's cat yesterday while she was away.", 1, "I remember feeding the neighbour's cat yesterday while she was away.", "Remember + gerund means recall a past action. Remember + to-infinitive means remember to perform a task."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l1-r8", [
        "The cyclist stopped to drink some water before continuing up the hill.",
        "She remembers meeting her cousin at the station last summer.",
        "He forgot to bring his lunch, so he bought a sandwich nearby.",
        "Remember to call the clinic as soon as it opens tomorrow.",
      ], "The guide stopped to point out a rare bird beside the path.", 2, "Nina stopped biting her nails after she decided to break the habit.", "Stop + gerund means quit a habit. Stop + to-infinitive means pause in order to do an action."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l1-r9", [
        "I will always remember hearing the choir sing in the old church.",
        "The driver stopped to check that the luggage was secure.",
        "Do not forget to send the application before the deadline.",
        "She forgot to lock the office, so the caretaker had to return and secure it.",
      ], "She remembered to lock the office last night; she can still recall the click of the key.", 3, "She remembered locking the office last night; she can still recall the click of the key.", "Remember + gerund is used to recall an event. Remember + to-infinitive is used for remembering a task."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l1-r10", [
        "He stopped to pick up a dropped glove while walking to work.",
        "I remember leaving my notebook on the kitchen table this morning.",
        "She forgot to water the plants, so the soil is completely dry.",
        "We stopped to refill our bottles at the fountain.",
      ], "They stopped to use disposable cups after the office installed a dishwasher.", 4, "They stopped using disposable cups after the office installed a dishwasher.", "Stop + gerund means quit an activity; stop + to-infinitive means pause in order to do it."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Choose forms that express an attempt or experiment, a remembered task or memory, and a past regret or present announcement.",
    items: [
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l2-r1", [
        "The drawer was stuck, so I tried pulling it from the other side as a possible solution.",
        "She tried to contact the supplier several times, but no one answered.",
        "I regret telling the team about the delay before I had confirmed the dates.",
        "We regret to inform you that the afternoon service has been cancelled.",
      ], "The drawer was stuck, so I tried to pulling it from the other side as a possible solution.", 0, "The drawer was stuck, so I tried pulling it from the other side as a possible solution.", "Try + gerund means test a method; use the gerund directly, without to. Try + to-infinitive means make an effort."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l2-r2", [
        "He tried to lift the heavy box, but it would not move.",
        "I regret saying that the presentation was boring; I should have been more tactful.",
        "The technician tried restarting the router as a way to restore the connection.",
        "She regrets to announce that the final concert will not take place.",
      ], "We tried to pushing the locked door, but it was too heavy to move.", 1, "We tried to push the locked door, but it was too heavy to move.", "Try + to-infinitive means make an effort to do something. Try + gerund means test a possible method."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l2-r3", [
        "She regrets to tell you that your appointment has been moved to Monday.",
        "They tried to reach the summit before the weather changed.",
        "He tried adding a little more flour to make the dough less sticky.",
        "I regret to spoke so sharply during the meeting yesterday.",
      ], "I regret to have spoken so sharply during the meeting yesterday.", 2, "I regret speaking so sharply during the meeting yesterday.", "Regret + gerund expresses remorse about a past action. Regret + to-infinitive is used to introduce something regrettable being said or done now."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l2-r4", [
        "The mechanic tried replacing the fuse as a quick way to test the circuit.",
        "She regrets missing the train because she left home too late.",
        "We regret to announce that the museum will close early today.",
        "I tried to reach the top shelf, but I could not stretch far enough.",
      ], "He tried to adding a little oil to the stiff hinge as an experiment.", 3, "He tried adding a little oil to the stiff hinge as an experiment.", "Try + gerund means test a possible solution; do not put to before the gerund."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l2-r5", [
        "She tried to open the jar, but the lid would not turn.",
        "We regret to inform passengers that the lift is temporarily out of service.",
        "He regrets sharing the password because it gave other people access to his files.",
        "They tried moving the lamp beside the window to see whether the room looked brighter.",
      ], "I regret shared my password with the whole team; I wish I had kept it private.", 4, "I regret sharing my password with the whole team; I wish I had kept it private.", "Regret + gerund expresses regret about a past action. Regret + to-infinitive introduces a regrettable announcement."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l2-r6", [
        "I tried to catch the last bus, but it pulled away before I reached the stop.",
        "The soup tasted flat, so she tried adding a pinch of salt to test the flavour.",
        "He regrets not checking the figures before sending the report.",
        "We regret to say that the payment did not go through.",
      ], "The soup tasted flat, so she tried to adding a pinch of salt as an experiment.", 0, "The soup tasted flat, so she tried adding a pinch of salt as an experiment.", "Try + gerund presents an action as an experiment; use the gerund without to."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l2-r7", [
        "The guide tried to explain the route, but the map was too damaged to read.",
        "She regrets to tell the committee that the grant application was unsuccessful.",
        "I regret to interrupt, but the final train leaves in five minutes.",
        "They regret choosing a hotel so far from the conference centre.",
      ], "He regrets to spent so much time checking a figure that was already correct.", 1, "He regrets spending so much time checking a figure that was already correct.", "Regret + gerund refers to feeling sorry about a past action. Regret + to-infinitive introduces a current announcement."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l2-r8", [
        "The child tried to reach the shelf but could not stretch high enough.",
        "We regret making the change before consulting the people who use the service.",
        "I tried restarting the printer as a possible way to clear the error.",
        "They regret to announce that the outdoor event has been postponed.",
      ], "I tried to restarting the printer as a possible way to clear the error.", 2, "I tried restarting the printer as a possible way to clear the error.", "Try + gerund means test a method; use the gerund directly."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l2-r9", [
        "The builders tried to move the stone, but it was too heavy for them.",
        "I regret leaving the documents on the train; they contained my notes.",
        "She tried changing the batteries to see whether the clock would start.",
        "We regret to report that the northern road remains closed.",
      ], "They tried to changing the batteries as a way to test the remote control.", 3, "They tried changing the batteries as a way to test the remote control.", "Try + gerund introduces a method or experiment; do not use to + gerund."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l2-r10", [
        "I regret to inform you that your application was not successful.",
        "He tried to persuade the caretaker to leave the gate unlocked.",
        "We tried using a different cable to see whether the monitor would work.",
        "She regrets cancelling the booking before checking the revised dates.",
      ], "The mechanic tried to replacing the cable as a way to find the fault.", 4, "The mechanic tried replacing the cable as a way to find the fault.", "Try + gerund means test a possible solution; to + gerund is not used."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use remember, forget, stop, try and go on to distinguish a past event, an intended task, a method and a next action.",
    items: [
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l3-r1", [
        "After answering several questions, the researcher went on to describe the results.",
        "I remember locking the archive before I left; I can picture turning the key.",
        "She tried to translate the note, but several words were missing.",
        "He stopped checking his phone during meals after his family asked him to.",
      ], "After answering several questions, the researcher went on describing the results as the next stage of the presentation.", 0, "After answering several questions, the researcher went on to describe the results.", "Go on + to-infinitive means move on to a new action or topic. Go on + gerund means continue the same activity."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l3-r2", [
        "She forgot to send the attachment, so the message arrived without it.",
        "We stopped to compare the two maps before choosing a route.",
        "The speaker went on to answer questions after finishing the main talk.",
        "He tried to open the window, but the swollen frame would not move.",
      ], "He tried to checking the lock, but the key would not turn.", 1, "He tried to check the lock, but the key would not turn.", "Try + to-infinitive means make an effort; use the base verb after to."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l3-r3", [
        "I remember meeting the new director at last year's conference.",
        "They stopped to inspect the bridge before driving across it.",
        "The tutor went on explaining the rule after the bell rang, continuing the same lesson.",
        "She forgot to bring the signed form, so she could not register.",
      ], "I remember to met the new director at last year's conference.", 2, "I remember meeting the new director at last year's conference.", "Remember + gerund means recall a past event. Remember + to-infinitive means remember a task that still needs doing."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l3-r4", [
        "He tried to open the jammed window, but it would not move.",
        "We stopped to let the ambulance pass through the narrow street.",
        "The lecturer went on to discuss the practical consequences after outlining the theory.",
        "She tried turning the key slowly as a possible way to start the engine.",
      ], "After outlining the theory, the lecturer went on discussing the practical consequences as a new section of the talk.", 3, "After outlining the theory, the lecturer went on to discuss the practical consequences as a new section of the talk.", "Go on + to-infinitive marks a new action or topic; go on + gerund means continue the same action."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l3-r5", [
        "Remember to lock the side door after the last member of staff leaves.",
        "The driver stopped to check the tyre pressure before the long journey.",
        "They went on discussing the same proposal after the chair returned.",
        "I remember visiting the gallery when it first opened.",
      ], "Remember locking to the side door tonight; the building must be secure before you go home.", 4, "Remember to lock the side door tonight; the building must be secure before you go home.", "Remember + to-infinitive means do not forget a future task. Remember + gerund means recall a past action."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l3-r6", [
        "He forgot to attach the file, so the recipient could not open it.",
        "She went on to lead the organisation after working there as a researcher.",
        "We stopped to ask whether the footpath was open to the public.",
        "We stopped to look at the old bridge on our way home.",
      ], "I remember to saw the original painting during my visit last summer.", 0, "I remember seeing the original painting during my visit last summer.", "Remember + gerund is used to recall an experience that happened in the past."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l3-r7", [
        "The meeting went on running for another hour because several issues remained unresolved.",
        "We tried to reach the cabin before dark, but the snow slowed us down.",
        "He stopped to take a call while walking back to the office.",
        "She forgot to turn off the tap, and water spilled onto the floor.",
      ], "The meeting went on to running for another hour because several issues remained unresolved.", 1, "The meeting went on running for another hour because several issues remained unresolved.", "Go on + gerund means continue the same activity. Go on + to-infinitive introduces a new action."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l3-r8", [
        "After reviewing the first proposal, the committee went on to consider two alternatives.",
        "I stopped to buy a newspaper on the way to the station.",
        "He remembers visiting the workshop when he was a child.",
        "The technician tried replacing the cable as a possible fix for the connection problem.",
      ], "She remembered to speaking to the landlord yesterday, and now the repair is booked.", 2, "She remembered speaking to the landlord yesterday, and now the repair is booked.", "Remember + gerund recalls a completed past conversation; remember + to-infinitive refers to not forgetting a task."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l3-r9", [
        "She went on to establish a second clinic after the first one became successful.",
        "I tried to reach the upper shelf, but it was just beyond my fingers.",
        "They stopped working at six because the office closed.",
        "He forgot to meet the courier, so the package was returned to the depot.",
      ], "They stopped to working at six because the office closed for the evening.", 3, "They stopped working at six because the office closed for the evening.", "Stop + gerund means finish or cease an activity. Stop + to-infinitive means pause another activity in order to work."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l3-r10", [
        "I remember seeing the lights go out just before the alarm sounded.",
        "The guide stopped to point out a carved detail above the doorway.",
        "They went on talking about the same issue after the break.",
        "She tried to open the window, but the frame was swollen with rain.",
      ], "The report went on to describing the original problem after the recommendations, as its next section.", 4, "The report went on to describe the original problem after the recommendations, as its next section.", "Go on + to-infinitive introduces a new section or action; after to, use the base verb."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Distinguish intention, consequence, continued action and a new stage in complex contexts with mean, go on, regret and need.",
    items: [
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l4-r1", [
        "The delay meant missing the last connection, so we booked a room nearby.",
        "She meant to send the revised figures, but she attached the earlier version by mistake.",
        "The chair went on to summarise the discussion after answering the audience's questions.",
        "I regret signing the agreement before checking the cancellation terms.",
      ], "The delay meant to miss the last connection, so we booked a room nearby.", 0, "The delay meant missing the last connection, so we booked a room nearby.", "Mean + gerund means involve or result in. Mean + to-infinitive means intend to do something."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l4-r2", [
        "After describing the symptoms, the patient went on to explain when they first appeared.",
        "This role means coordinating several teams across different time zones.",
        "He forgot to submit the expense claim, so the payment was delayed.",
        "They regret to inform residents that the water supply will be interrupted.",
      ], "She meant changing the figures before the report was published, but she never received the final data.", 1, "She meant to change the figures before the report was published, but she never received the final data.", "Mean + to-infinitive expresses intention. Mean + gerund describes what an action or situation involves."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l4-r3", [
        "The device needs cleaning before it can be used safely again.",
        "He tried to persuade the committee to reconsider the original decision.",
        "We regret to announce that the archive will remain closed during the inspection.",
        "The board went on discussing the same options after the consultant left.",
      ], "The device needs to cleaning before it can be used safely again.", 2, "The device needs cleaning before it can be used safely again.", "Need + gerund has a passive meaning: the device needs to be cleaned. Need can also take a to-infinitive with an active subject: someone needs to clean it."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l4-r4", [
        "I regret to say that the figures in the first report were inaccurate.",
        "The repairs mean closing the footpath for at least two weeks.",
        "She stopped to speak to the caretaker before entering the building.",
        "After outlining the budget, the treasurer went on to describe the funding risks.",
      ], "The new schedule means to close the footpath for at least two weeks.", 3, "The new schedule means closing the footpath for at least two weeks.", "Mean + gerund describes what a situation involves or results in; mean + to-infinitive expresses someone's intention."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l4-r5", [
        "She meant to call the supplier before noon, but the meeting ran late.",
        "The revised procedure means checking each reference against the original record.",
        "The patient needs to take the tablets with food as directed.",
        "He went on to publish a second article after the first one attracted attention.",
      ], "The revised procedure means to check each reference against the original record.", 4, "The revised procedure means checking each reference against the original record.", "Mean + gerund means involve or require. Mean + to-infinitive describes an intention."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l4-r6", [
        "The report went on to recommend a further review after presenting the survey results.",
        "We stopped to examine the damaged sign before continuing along the path.",
        "I regret to sent the figures before checking the source document.",
        "The broken lock needs replacing before the flat is rented again.",
      ], "I regret to have sent the figures before checking the source document.", 0, "I regret sending the figures before checking the source document.", "Regret + gerund expresses remorse about a past action. Regret + to-infinitive usually introduces something regrettable being said or done now."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l4-r7", [
        "He meant to explain the delay, but the chair moved on to another question.",
        "This route means climbing a steep section before reaching the ridge.",
        "The editor went on to discuss the effect of the change on local businesses.",
        "She stopped to collect the signed forms from the front desk.",
      ], "He meant explaining the delay, but the chair moved on to another question.", 1, "He meant to explain the delay, but the chair moved on to another question.", "Mean + to-infinitive expresses intention; mean + gerund describes what something involves."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l4-r8", [
        "They regret having ignored the warning signs before the storm arrived.",
        "The council went on debating the proposal after the public session ended.",
        "The report went on to list the measures already taken by the agency.",
        "The old boiler needs replacing before winter begins.",
      ], "The old boiler needs to replacing before winter begins.", 2, "The old boiler needs replacing before winter begins.", "Need + gerund has passive meaning: the boiler needs to be replaced. Alternatively, use needs to be replaced."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l4-r9", [
        "She stopped working on the draft when the editor asked her to pause.",
        "He tried to lift the cabinet, but it was too heavy to move alone.",
        "The first test went on for an hour before the team changed the procedure.",
        "We regret to announce that the application period has been extended.",
      ], "She stopped to work on the draft when the editor asked her to cease working.", 3, "She stopped working on the draft when the editor asked her to cease working.", "Stop + gerund means cease an activity. Stop + to-infinitive means pause another activity in order to work."),
      question("gerunds-infinitives-different-gerund-infinitive-meanings-l4-r10", [
        "The company went on expanding after its first regional office proved successful.",
        "I regret to tell you that the interview has been moved to next week.",
        "This change means updating every copy of the handbook before distribution.",
        "He meant to include the latest figures, but the file he sent was out of date.",
      ], "The company went on to expanding after its first regional office proved successful.", 4, "The company went on expanding after its first regional office proved successful.", "Go on + gerund means continue the same activity; go on + to-infinitive means move on to a new action."),
    ],
  },
];
