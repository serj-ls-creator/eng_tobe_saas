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

export const canCouldMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use can and could with the base verb for ability, possibility and simple requests.",
    items: [
      question("modals-can-could-l1-r1", [
        "My sister can speak French and Italian.",
        "Could you help me carry these books upstairs?",
        "You can leave your coat on the chair by the door.",
        "We could hear the band practising from the next street.",
      ], "Our new neighbour cans play the piano beautifully.", 0, "Our new neighbour can play the piano beautifully.", "Can is a modal verb and does not take -s in the third-person singular."),
      question("modals-can-could-l1-r2", [
        "Can I borrow your charger for a few minutes?",
        "The children could see the lighthouse from the beach.",
        "This key can open both doors in the hallway.",
        "She could read simple stories before she started school.",
      ], "This key can to open both doors in the hallway.", 1, "This key can open both doors in the hallway.", "After can, use the base verb without to."),
      question("modals-can-could-l1-r3", [
        "He can usually find a quiet place to study.",
        "Could you send me the address before lunch?",
        "We can meet outside the library at half past four.",
        "It could rain later, so take a waterproof jacket.",
      ], "Could you to send me the address before lunch?", 2, "Could you send me the address before lunch?", "Could is followed by the base verb without to in a request."),
      question("modals-can-could-l1-r4", [
        "They could see the mountains clearly from the train.",
        "You can use the printer beside the reception desk.",
        "Could we sit near the window, if those seats are free?",
        "My brother could play the violin when he was eight.",
      ], "My brother could plays the violin when he was eight.", 3, "My brother could play the violin when he was eight.", "Could is followed by the base form play, not plays."),
      question("modals-can-could-l1-r5", [
        "I can hear someone calling from the garden.",
        "Could you close the curtains before the film starts?",
        "The old computer can run the new drawing programme.",
        "They could visit the castle if they finish work early.",
      ], "When I was younger, I can swim across the lake.", 4, "When I was younger, I could swim across the lake.", "Use could for general ability in the past."),
      question("modals-can-could-l1-r6", [
        "Can this tablet connect to the school network?",
        "The puppy could not reach its water bowl on the shelf.",
        "She can remember every name after meeting someone once.",
        "We could see the stage from our seats near the back.",
      ], "She can remembers every name after meeting someone once.", 0, "She can remember every name after meeting someone once.", "A modal is followed by the base verb: can remember, not can remembers."),
      question("modals-can-could-l1-r7", [
        "You can ask the librarian for help with the catalogue.",
        "Could you help me move this table away from the door?",
        "I could stay a little longer if you need another hand.",
        "The soup can be frozen in small containers for later.",
      ], "Could you helping me move this table away from the door?", 1, "Could you help me move this table away from the door?", "Could is followed by the base verb help, not the -ing form."),
      question("modals-can-could-l1-r8", [
        "Our dog can open the garden gate if it is not latched.",
        "It could be a good idea to check the timetable online.",
        "I can see the river from the upstairs window.",
        "Could I use your phone to call the taxi company?",
      ], "I can to see the river from the upstairs window.", 2, "I can see the river from the upstairs window.", "Can is followed directly by the base verb see, without to."),
      question("modals-can-could-l1-r9", [
        "When I was little, I could spend hours building model trains.",
        "Can you tell me which platform the train leaves from?",
        "The new lift can carry up to eight passengers.",
        "She could hear the waves from her bedroom at night.",
      ], "She could to hear the waves from her bedroom at night.", 3, "She could hear the waves from her bedroom at night.", "Could is followed by the base verb hear, not to + verb."),
      question("modals-can-could-l1-r10", [
        "Could we move the meeting to Thursday afternoon?",
        "You can leave your bicycle in the covered area.",
        "The children could see the fireworks from their balcony.",
        "I can help you carry those boxes after lunch.",
      ], "He could speaks confidently in front of the class even at primary school.", 4, "He could speak confidently in front of the class even at primary school.", "Use the base form speak after could."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Distinguish present ability, general past ability, permission and polite requests.",
    items: [
      question("modals-can-could-l2-r1", [
        "Could I leave my bag here while I visit the gallery?",
        "She can solve the puzzle without looking at the clues.",
        "When he was twelve, he could repair simple bicycles.",
        "The road can become slippery when the temperature drops.",
      ], "When we lived near the coast, we can walk to the beach every day.", 0, "When we lived near the coast, we could walk to the beach every day.", "Use could for a general ability or opportunity in the past."),
      question("modals-can-could-l2-r2", [
        "Can I use the meeting room for a short call?",
        "Could you check whether the front door is locked?",
        "The old map could be difficult to read in low light.",
        "I can understand the instructions now that I have seen the diagram.",
      ], "Could you to check whether the front door is locked?", 1, "Could you check whether the front door is locked?", "Could is followed by the base verb check, without to."),
      question("modals-can-could-l2-r3", [
        "The students could use the computer room after class last year.",
        "He can usually finish the crossword before breakfast.",
        "You could ask the caretaker to turn on the hall lights.",
        "This fabric can be washed at a low temperature.",
      ], "You could to ask the caretaker to turn on the hall lights.", 2, "You could ask the caretaker to turn on the hall lights.", "Could is a modal verb and is followed by the base form ask."),
      question("modals-can-could-l2-r4", [
        "Could you tell me where the nearest bus stop is?",
        "We can see the stadium from the top floor of the hotel.",
        "She could play chess well when she was at school.",
        "The office can close early on public holidays.",
      ], "The office can closes early on public holidays.", 3, "The office can close early on public holidays.", "Use the base verb close after can."),
      question("modals-can-could-l2-r5", [
        "I could read short chapter books by the time I was six.",
        "The museum can be crowded on free-entry days.",
        "Can we take these chairs outside for the event?",
        "He can remember the route without using a navigation app.",
      ], "My grandparents could to speak some Welsh when they lived in Cardiff.", 4, "My grandparents could speak some Welsh when they lived in Cardiff.", "Use could + base verb for general past ability."),
      question("modals-can-could-l2-r6", [
        "Could you carry the smaller suitcase to the car?",
        "The website can store your draft until you return.",
        "When she was younger, she could climb that hill in under an hour.",
        "We can hear the announcement from the waiting room.",
      ], "When she was younger, she could to climb that hill in under an hour.", 0, "When she was younger, she could climb that hill in under an hour.", "Could is followed by the base verb climb, with no to."),
      question("modals-can-could-l2-r7", [
        "Can I take a photograph of the painting?",
        "Could the delivery arrive before the shop closes?",
        "You can leave the completed forms with the receptionist.",
        "He could speak three languages by the end of secondary school.",
      ], "He could speaks three languages by the end of secondary school.", 1, "He could speak three languages by the end of secondary school.", "Use the base form speak after could."),
      question("modals-can-could-l2-r8", [
        "Could we borrow two folding chairs for the afternoon?",
        "The small boat can carry four people safely.",
        "I could see the path clearly after the clouds moved away.",
        "My aunt can drive a bus as well as a car.",
      ], "My aunt can to drive a bus as well as a car.", 2, "My aunt can drive a bus as well as a car.", "Can is followed by the base form drive, not to + verb."),
      question("modals-can-could-l2-r9", [
        "We could hear the church bells from our garden every Sunday.",
        "Can you send the updated schedule to the whole group?",
        "The class can use dictionaries during this activity.",
        "The old bridge could support heavy vehicles before it was closed.",
      ], "The old bridge could supports heavy vehicles before it was closed.", 3, "The old bridge could support heavy vehicles before it was closed.", "Use the base form support after could."),
      question("modals-can-could-l2-r10", [
        "Could I speak to someone about changing my appointment?",
        "He can fix the loose handle with a small screwdriver.",
        "The forecast says it could snow overnight in the hills.",
        "They can meet us at the station after the concert.",
      ], "When Ana was at university, she can stay in the laboratory until midnight.", 4, "When Ana was at university, she could stay in the laboratory until midnight.", "Use could for a past ability or permission."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use could for general past ability and possibility, and was able to for a successful action on one occasion.",
    items: [
      question("modals-can-could-l3-r1", [
        "After three attempts, the climber was able to reach the ledge safely.",
        "At primary school, I could run faster than anyone in my class.",
        "They could not find the entrance, despite checking the map twice.",
        "She can speak to the technician after the morning briefing.",
      ], "After several hours, the rescue team could to reach the stranded hikers.", 0, "After several hours, the rescue team was able to reach the stranded hikers.", "For a successful action on one specific occasion, use was/were able to or managed to, rather than could."),
      question("modals-can-could-l3-r2", [
        "Could you explain how the figures in this table were calculated?",
        "The warning light can indicate that the battery is running low.",
        "They could hear the announcement, but they could not understand every word.",
        "We were able to find the missing key under the back step.",
      ], "The hikers could to see the valley from the summit on clear days.", 1, "The hikers could see the valley from the summit on clear days.", "Could is followed by the base verb see, without to."),
      question("modals-can-could-l3-r3", [
        "The technician could not restart the system until the power returned.",
        "I can see why the residents are concerned about the construction.",
        "The firefighters could rescue families from upper floors because they carried specialist ladders.",
        "Could I ask you to repeat the final part of your question?",
      ], "The firefighters could rescued the family before the smoke reached the upper floor.", 2, "The firefighters were able to rescue the family before the smoke reached the upper floor.", "In a positive statement about one completed achievement, use were able to or managed to; the base verb follows could."),
      question("modals-can-could-l3-r4", [
        "When we lived abroad, we could travel by train almost every weekend.",
        "The new assistant can manage the booking system without help.",
        "Could you let me know if the timetable changes?",
        "Despite the thick fog, the pilot was able to land the plane safely.",
      ], "Despite the thick fog, the pilot could to land the plane safely.", 3, "Despite the thick fog, the pilot was able to land the plane safely.", "Was able to is used for a particular successful action in the past."),
      question("modals-can-could-l3-r5", [
        "She could read music long before she learned to play an instrument.",
        "You can contact the help desk if the error appears again.",
        "Could the delay affect our connection at the airport?",
        "The paramedic was able to stop the bleeding before the ambulance arrived.",
      ], "When my father was a teenager, he could to repair radios for his neighbours.", 4, "When my father was a teenager, he could repair radios for his neighbours.", "Use could + base verb for a general past ability; do not add to."),
      question("modals-can-could-l3-r6", [
        "Could the noise be coming from the ventilation system?",
        "I could not access the account until the administrator reset my password.",
        "She was able to unlock the office after finding the spare key.",
        "We can hear the train approaching from the platform.",
      ], "The technician could to restore the deleted files before the office opened.", 0, "The technician was able to restore the deleted files before the office opened.", "Use was able to for a completed success on one particular occasion. Could is followed directly by a base verb."),
      question("modals-can-could-l3-r7", [
        "They could see the northern lights from their village every winter.",
        "The team managed to finish the repairs before the water reached the road.",
        "Can you check whether the side entrance is still open?",
        "He could remember every street name in the old neighbourhood.",
      ], "He could to remember every street name in the old neighbourhood.", 1, "He could remember every street name in the old neighbourhood.", "Could is followed by the base form remember, without to."),
      question("modals-can-could-l3-r8", [
        "After the final test, the engineers were able to identify the source of the fault.",
        "Could you send the draft to the editor before the end of the day?",
        "The company can deliver the replacement part by Friday.",
        "When she worked in the library, she could answer questions about local records.",
      ], "After the final test, the engineers could identified the source of the fault.", 2, "After the final test, the engineers were able to identify the source of the fault.", "For a particular successful result, use were able to or managed to. Could takes the base form."),
      question("modals-can-could-l3-r9", [
        "When he was a child, he could spend entire afternoons drawing maps.",
        "The new detector can identify smoke before it becomes visible.",
        "We could hear the orchestra warming up behind the curtain.",
        "They were able to reach the village before the road was closed.",
      ], "The students could to use the science lab after school last year.", 3, "The students could use the science lab after school last year.", "Could is followed by the base verb use, without to."),
      question("modals-can-could-l3-r10", [
        "Could the missing parcel have been left at the neighbour's house?",
        "She can describe the route without looking at her notes.",
        "They were able to repair the generator during the night.",
        "We could hear the rain start just before the power went out.",
      ], "The firefighters could rescued everyone from the building before the roof collapsed.", 4, "The firefighters were able to rescue everyone from the building before the roof collapsed.", "For a positive, completed achievement on one occasion, use were able to or managed to."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Use can and could accurately in deductions, unreal situations, and modal-perfect constructions.",
    items: [
      question("modals-can-could-l4-r1", [
        "That cannot be the right address; the building number is different.",
        "The lights are still on, so someone could be working upstairs.",
        "She could have missed the earlier train because of the roadworks.",
        "He cannot have completed the report already; he only received the data an hour ago.",
      ], "He can have completed the report already; he only received the data an hour ago.", 0, "He cannot have completed the report already; he only received the data an hour ago.", "Cannot have + past participle expresses a strong belief that a past event was impossible."),
      question("modals-can-could-l4-r2", [
        "Could you have left the folder in the conference room by mistake?",
        "The old bridge could be unsafe after several days of heavy rain.",
        "We could have taken the earlier train, but we chose to wait for Sam.",
        "You can ask for a second opinion if the instructions are unclear.",
      ], "You can to ask for a second opinion if the instructions are unclear.", 1, "You can ask for a second opinion if the instructions are unclear.", "Can is followed by the base verb ask, not to + verb."),
      question("modals-can-could-l4-r3", [
        "She cannot have seen the notice because it was posted after she left.",
        "I could be wrong, but the meeting may have moved to another room.",
        "The team could have avoided the delay by checking the equipment earlier.",
        "This explanation can account for the difference between the two totals.",
      ], "This explanation can to account for the difference between the two totals.", 2, "This explanation can account for the difference between the two totals.", "Use can + base verb: can account."),
      question("modals-can-could-l4-r4", [
        "Could the package have been delivered to the wrong building?",
        "The museum can be reached by bus from the central station.",
        "They could be waiting in the café beside the main entrance.",
        "The warning could have appeared earlier if the sensor was working properly.",
      ], "That answer could explains why the two measurements do not match.", 3, "That answer could explain why the two measurements do not match.", "Could is followed by the base form explain."),
      question("modals-can-could-l4-r5", [
        "You could have saved the file in the shared folder instead of on the desktop.",
        "The office can receive deliveries between nine and five.",
        "He cannot have forgotten the appointment; I sent him a reminder this morning.",
        "Could you have misunderstood the message because of the poor connection?",
      ], "The instructions can be followed without to install any additional software.", 4, "The instructions can be followed without installing any additional software.", "Without is a preposition and is followed by a gerund, even after a passive modal."),
      question("modals-can-could-l4-r6", [
        "The sound could have come from the pipes in the basement.",
        "She can explain why the figures changed between the two reports.",
        "Could you please confirm the room number before we send the invitations?",
        "The team could be testing the new equipment in the west wing.",
      ], "Could you please to confirm the room number before we send the invitations?", 0, "Could you please confirm the room number before we send the invitations?", "In a polite request, could is followed by the base verb confirm, without to."),
      question("modals-can-could-l4-r7", [
        "If the weather improved, we could finish the survey this afternoon.",
        "The missing file could have been moved to an archived folder.",
        "Can the current system support that many users at once?",
        "The answer can depend on which version of the policy applies.",
      ], "The answer can depends on which version of the policy applies.", 1, "The answer can depend on which version of the policy applies.", "Can is followed by the base form depend, not depends."),
      question("modals-can-could-l4-r8", [
        "The team could have prevented the outage by replacing the damaged cable.",
        "That cannot be the same document; the reference numbers are different.",
        "Could this unusual pattern be caused by a faulty sensor?",
        "The team could have overlooked an important detail in the estimate.",
      ], "I could have check the booking already, but I am not certain.", 2, "I could have checked the booking already, but I am not certain.", "Use could have + past participle to describe a possible past action when the speaker is uncertain."),
      question("modals-can-could-l4-r9", [
        "They could be using the smaller meeting room while the main hall is repaired.",
        "You can download the updated form from the council website.",
        "We could have taken a taxi, but the last bus was still running.",
        "She cannot have received the revised schedule yet; it was sent this morning.",
      ], "She cannot to have received the revised schedule yet; it was sent this morning.", 3, "She cannot have received the revised schedule yet; it was sent this morning.", "Use cannot have + past participle for a negative deduction about a past event."),
      question("modals-can-could-l4-r10", [
        "Could the noise have been caused by a loose panel under the desk?",
        "He can describe the procedure clearly to new members of staff.",
        "The delay could have affected several connecting services.",
        "If we had more time, we could check the figures once again.",
      ], "She could have to completes the form again if the office changes its requirements.", 4, "She could have to complete the form again if the office changes its requirements.", "Could have to expresses a possible obligation; after to, use the base form complete."),
    ],
  },
];
