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

export const gerundsAfterPrepositionsMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use a gerund after common prepositions such as after, before, without and about.",
    items: [
      question("gerunds-infinitives-gerunds-after-prepositions-l1-r1", [
        "After finishing her homework, Lina went out to meet her friends.",
        "He left the room without saying goodbye to the host.",
        "We talked about visiting the new art museum on Saturday.",
        "Wash your hands before preparing the vegetables.",
      ], "She checked the address before to leave the house.", 0, "She checked the address before leaving the house.", "Before is a preposition here, so it is followed by a gerund."),
      question("gerunds-infinitives-gerunds-after-prepositions-l1-r2", [
        "They went home after watching the final episode.",
        "I am interested in learning more about local history.",
        "Nora is good at drawing detailed maps of the town.",
        "He thanked us for helping him carry the boxes upstairs.",
      ], "Nora is good at to draw detailed maps of the town.", 1, "Nora is good at drawing detailed maps of the town.", "At is a preposition after good at, so use a gerund. (The incorrect option is the one with to draw.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l1-r3", [
        "She apologised for arriving late to the meeting.",
        "We went outside after finishing the paperwork.",
        "He is worried about missing the last bus home.",
        "The children left without putting away their games.",
      ], "The children left without to put away their games.", 2, "The children left without putting away their games.", "Without is a preposition and must be followed by a gerund. (The incorrect option is the one with to put.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l1-r4", [
        "She is excited about starting her first job next week.",
        "The dog ran outside instead of waiting by the door.",
        "He thanked his neighbour for bringing in the parcels.",
        "We left the café before ordering another drink.",
      ], "We left the café before to order another drink.", 3, "We left the café before ordering another drink.", "Before is a preposition in this sentence and takes a gerund. (The incorrect option is the one with to order.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l1-r5", [
        "They are tired of hearing the same excuse every week.",
        "I am looking forward to seeing the finished garden.",
        "He left without telling anyone where he was going.",
        "We discussed taking the train instead of driving.",
      ], "We discussed about taking the train instead of driving.", 4, "We discussed taking the train instead of driving.", "Discuss is a transitive verb and does not take about before its object. Instead of is followed by a gerund. (The incorrect option adds an unnecessary preposition.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l1-r6", [
        "She is keen on learning how the old machine works.",
        "He is afraid of speaking in front of a large audience.",
        "I thanked them for waiting until the rain had stopped.",
        "We went for a walk after eating lunch.",
      ], "He is afraid of to speak in front of a large audience.", 0, "He is afraid of speaking in front of a large audience.", "Of is a preposition after afraid of, so use a gerund. (The incorrect option is the one with to speak.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l1-r7", [
        "They are interested in joining the evening photography class.",
        "The guide warned us against walking too close to the cliff edge.",
        "We talked about changing the time of the appointment.",
        "He left the office without switching off his computer.",
      ], "He left the office without to switch off his computer.", 1, "He left the office without switching off his computer.", "Without is a preposition and is followed by a gerund. (The incorrect option is the one with to switch.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l1-r8", [
        "After checking the timetable, we decided to take the earlier train.",
        "She is worried about losing the notes before the exam.",
        "He thanked the mechanic for repairing the bicycle so quickly.",
        "I am used to walking to work in the warmer months.",
      ], "She is worried about to lose the notes before the exam.", 2, "She is worried about losing the notes before the exam.", "About is a preposition after worried about, so use a gerund. (The incorrect option is the one with to lose.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l1-r9", [
        "The students practised speaking slowly before the presentation.",
        "She apologised for making a mistake in the first calculation.",
        "They went home after finishing the final exercise.",
        "He is responsible for checking the inventory each week.",
      ], "They went home after to finish the final exercise.", 3, "They went home after finishing the final exercise.", "After is a preposition before the activity, so use a gerund. (The incorrect option is the one with to finish.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l1-r10", [
        "She is interested in restoring old radios.",
        "They left without making any noise in the hallway.",
        "I look forward to hearing about your trip.",
        "He was punished for breaking the classroom window.",
      ], "He was punished for to break the classroom window.", 4, "He was punished for breaking the classroom window.", "For is a preposition and is followed by a gerund. (The incorrect option is the one with to break.)"),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use gerunds after adjective and noun + preposition patterns, and after common multiword prepositions.",
    items: [
      question("gerunds-infinitives-gerunds-after-prepositions-l2-r1", [
        "The staff are responsible for keeping the entrance clear.",
        "She succeeded in finding a quieter route to the station.",
        "I am accustomed to working with clients from different time zones.",
        "We left early in order to avoid the heavy traffic.",
      ], "He is capable of to solve the problem without extra help.", 0, "He is capable of solving the problem without extra help.", "Of is a preposition after capable of, so use a gerund."),
      question("gerunds-infinitives-gerunds-after-prepositions-l2-r2", [
        "They insisted on paying for the meal themselves.",
        "She is accustomed to travelling for work.",
        "The team succeeded in completing the survey before the deadline.",
        "I am interested in renting a room near the campus.",
      ], "The team succeeded in to complete the survey before the deadline.", 1, "The team succeeded in completing the survey before the deadline.", "In is a preposition after succeed in, so use a gerund. (The incorrect option is the one with to complete.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l2-r3", [
        "I am looking forward to working with the design team.",
        "He is worried about losing the file before it is backed up.",
        "The photographer objected to being photographed without permission.",
        "Without checking the measurements, the cabinet may not fit the alcove.",
      ], "Without to check the measurements, the cabinet may not fit the alcove.", 2, "Without checking the measurements, the cabinet may not fit the alcove.", "Without is a preposition and is followed by a gerund. (The incorrect option is the one with to check.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l2-r4", [
        "We left early instead of waiting for the next bus.",
        "She is responsible for checking each order before it is sent.",
        "I objected to being left out of the planning meeting.",
        "The new rule prevents visitors from feeding the birds.",
      ], "The new rule prevents visitors from to feed the birds.", 3, "The new rule prevents visitors from feeding the birds.", "From is a preposition after prevent someone from, so use a gerund. (The incorrect option is the one with to feed.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l2-r5", [
        "She is keen on joining the local photography group.",
        "The report is worth reading before the meeting.",
        "He left the room without drawing attention to himself.",
        "They succeeded in finding the missing reference in the archive.",
      ], "I am looking forward to receive the final decision next week.", 4, "I am looking forward to receiving the final decision next week.", "In look forward to, to is a preposition, so it takes a gerund."),
      question("gerunds-infinitives-gerunds-after-prepositions-l2-r6", [
        "The students are accustomed to sharing a small workspace.",
        "She is interested in learning how the device works.",
        "We succeeded in finding a quieter room for the interview.",
        "He is responsible for checking the figures before publication.",
      ], "We succeeded in to find a quieter room for the interview.", 0, "We succeeded in finding a quieter room for the interview.", "In is a preposition after succeed in, so use a gerund. (The incorrect option is the one with to find.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l2-r7", [
        "They objected to changing the schedule without consulting the staff.",
        "The course involves writing a short research paper.",
        "She apologised for interrupting the speaker during the discussion.",
        "He is capable of repairing the bicycle without replacing the wheel.",
      ], "He is capable of to repair the bicycle without replacing the wheel.", 1, "He is capable of repairing the bicycle without replacing the wheel.", "Of is a preposition after capable of, so use a gerund. (The incorrect option is the one with to repair.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l2-r8", [
        "The manager insisted on speaking to the supplier directly.",
        "She is used to working late during the busy season.",
        "I appreciate you helping me organise the event.",
        "They are interested in renting a studio near the station.",
      ], "They are interested in to rent a studio near the station.", 2, "They are interested in renting a studio near the station.", "In is a preposition after interested in, so use a gerund. (The incorrect option is the one with to rent.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l2-r9", [
        "We discussed inviting a local artist to the opening.",
        "He is used to working at the weekend.",
        "She objected to changing the wording without approval.",
        "I am looking forward to hear from the selection panel.",
      ], "I am looking forward to hearing from the selection panel.", 3, "I am looking forward to hearing from the selection panel.", "In look forward to, to is a preposition and must be followed by a gerund. (The incorrect option is the one with hear.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l2-r10", [
        "The guide is used to answering questions from visitors.",
        "She succeeded in convincing the committee to extend the deadline.",
        "We left the building instead of waiting in the crowded lobby.",
        "The new policy is intended to protect personal information.",
      ], "He is interested in to study marine biology at university.", 4, "He is interested in studying marine biology at university.", "In is a preposition after interested in, so use a gerund."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Recognise prepositions in longer phrases and distinguish prepositional to from the infinitive marker to.",
    items: [
      question("gerunds-infinitives-gerunds-after-prepositions-l3-r1", [
        "The residents objected to being moved before alternative housing was available.",
        "She is committed to improving access to the public library.",
        "He left the meeting without explaining why the figures had changed.",
        "We succeeded in recovering the files after the power failure.",
      ], "They look forward to be working with the new research group.", 0, "They look forward to working with the new research group.", "In look forward to, to is a preposition, so use a gerund."),
      question("gerunds-infinitives-gerunds-after-prepositions-l3-r2", [
        "By comparing the two maps, we found the missing footpath.",
        "The committee is considering whether to extend the consultation period.",
        "The council is responsible for maintaining the footpath along the river.",
        "She insisted on being included in the final discussion.",
      ], "She insisted on to be included in the final discussion.", 1, "She insisted on being included in the final discussion.", "On is a preposition after insist on, so use a gerund. (The incorrect option is the one with to be.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l3-r3", [
        "We are looking forward to hearing the committee's decision.",
        "The technician succeeded in restoring the damaged files.",
        "Without checking the source, the figures may be misleading.",
        "She is accustomed to working with several different databases.",
      ], "Without to check the source, the figures may be misleading.", 2, "Without checking the source, the figures may be misleading.", "Without is a preposition, so it is followed by a gerund. (The incorrect option is the one with to check.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l3-r4", [
        "The company prevented visitors from entering the restoration area.",
        "He objected to paying an additional fee for the service.",
        "She is interested in comparing the two translations.",
        "In spite of working late, the team missed the deadline.",
      ], "In spite of to work late, the team missed the deadline.", 3, "In spite of working late, the team missed the deadline.", "Of is part of the preposition in spite of, so follow it with a gerund. (The incorrect option is the one with to work.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l3-r5", [
        "The policy is aimed at reducing unnecessary energy use.",
        "She is used to dealing with confidential information.",
        "They left without telling the coordinator about the change.",
        "He is committed to improve the quality of the service.",
      ], "He is committed to improving the quality of the service.", 4, "He is committed to improving the quality of the service.", "In committed to, to is a preposition and takes a gerund. (The incorrect option is the one with improve.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l3-r6", [
        "The team succeeded in completing the survey before the deadline.",
        "She is worried about not receiving a reply before Friday.",
        "The witness left without answering the final question.",
        "We are looking forward to meeting the regional director.",
      ], "The witness left without to answer the final question.", 0, "The witness left without answering the final question.", "Without is a preposition and is followed by a gerund. (The incorrect option is the one with to answer.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l3-r7", [
        "He objected to being asked to repeat work he had already completed.",
        "They are interested in comparing the new figures with last year's data.",
        "The trail is difficult to follow after heavy rain.",
        "She succeeded in persuading the landlord to repair the stairs.",
      ], "She succeeded in to persuade the landlord to repair the stairs.", 1, "She succeeded in persuading the landlord to repair the stairs.", "In is a preposition after succeed in, so use a gerund. (The incorrect option is the one with to persuade.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l3-r8", [
        "He is responsible for checking that each item is labelled correctly.",
        "I am looking forward to seeing the revised plans.",
        "They left the archive without making a copy of the document.",
        "The team is committed to reduce waste throughout the production process.",
      ], "The team is committed to reducing waste throughout the production process.", 2, "The team is committed to reducing waste throughout the production process.", "In committed to, to is a preposition, so use a gerund. (The incorrect option is the one with reduce.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l3-r9", [
        "The report focuses on improving safety at the crossing.",
        "She apologised for having shared the draft before it was approved.",
        "We were surprised by how quickly the weather changed.",
        "The photographer objected to be photographed without permission.",
      ], "The photographer objected to being photographed without permission.", 3, "The photographer objected to being photographed without permission.", "Here to is a preposition after objected, so it takes the gerund being."),
      question("gerunds-infinitives-gerunds-after-prepositions-l3-r10", [
        "She is accustomed to speaking with clients from several countries.",
        "He prevented the child from touching the hot pan.",
        "We discussed how to organise the files before moving them.",
        "I am looking forward to hear what the reviewers recommend.",
      ], "I am looking forward to hearing what the reviewers recommend.", 4, "I am looking forward to hearing what the reviewers recommend.", "In look forward to, to is a preposition and takes a gerund. (The incorrect option is the one with hear.)"),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Apply gerund forms after complex prepositional phrases, passive constructions and prepositional to.",
    items: [
      question("gerunds-infinitives-gerunds-after-prepositions-l4-r1", [
        "The policy was criticised for failing to protect residents from unnecessary disruption.",
        "She is committed to preserving the original character of the building.",
        "The review focused on identifying the source of the repeated errors.",
        "They succeeded in reconstructing the timeline from incomplete records.",
      ], "The committee objected to publish the findings before the audit was complete.", 0, "The committee objected to publishing the findings before the audit was complete.", "Here to is a preposition after objected, so use a gerund."),
      question("gerunds-infinitives-gerunds-after-prepositions-l4-r2", [
        "The new process is intended to reduce delays during the approval stage.",
        "He apologised for having disclosed information that was still confidential.",
        "Without checking whether the figures include tax, the comparison may be misleading.",
        "We are looking forward to receive the independent review next month.",
      ], "We are looking forward to receiving the independent review next month.", 1, "We are looking forward to receiving the independent review next month.", "In look forward to, to is a preposition and must be followed by a gerund. (The incorrect option is the one with receive.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l4-r3", [
        "The agency is responsible for ensuring that all applications are reviewed fairly.",
        "The chair insisted on hearing from each department before making a decision.",
        "The organisation is committed to provide accessible materials in several formats.",
        "The researchers succeeded in identifying a pattern across the three datasets.",
      ], "The organisation is committed to providing accessible materials in several formats.", 2, "The organisation is committed to providing accessible materials in several formats.", "In committed to, to is a preposition and takes a gerund. (The incorrect option is the one with provide.)"),
      question("gerunds-infinitives-gerunds-after-prepositions-l4-r4", [
        "The report is worth reading, even though some of its data are now outdated.",
        "The council prevented contractors from entering the site before the inspection.",
        "The team objected to being held responsible for a decision it had not made.",
        "The programme aims to improve access to evening classes in rural areas.",
      ], "She left the meeting instead of to answer the questions from the press.", 3, "She left the meeting instead of answering the questions from the press.", "Instead of is a preposition and is followed by a gerund."),
      question("gerunds-infinitives-gerunds-after-prepositions-l4-r5", [
        "He was criticised for having ignored earlier warnings about the fault.",
        "The delay resulted from failing to confirm the booking in time.",
        "She is accustomed to working under pressure during the final weeks of a project.",
        "The programme aims to improve access to evening classes in rural areas.",
      ], "The programme focuses on to improving access to evening classes in rural areas.", 4, "The programme focuses on improving access to evening classes in rural areas.", "On is a preposition after focus on, so follow it with a gerund and do not add to."),
      question("gerunds-infinitives-gerunds-after-prepositions-l4-r6", [
        "The editor objected to changing the wording without consulting the authors.",
        "The department succeeded in reducing the average response time.",
        "They left the archive without recording the condition of the original box.",
        "She is committed to improving the training available to new staff.",
      ], "The panel is responsible for to review every appeal within thirty days.", 0, "The panel is responsible for reviewing every appeal within thirty days.", "For is a preposition after responsible for, so use a gerund."),
      question("gerunds-infinitives-gerunds-after-prepositions-l4-r7", [
        "I am looking forward to receiving the final copy after the revisions are complete.",
        "The study focuses on measuring how noise affects concentration.",
        "The residents objected to losing access to the only nearby bus route.",
        "The team is accustomed to working late during the final month of a project.",
      ], "The team is accustomed to work late during the final month of a project.", 2, "The team is accustomed to working late during the final month of a project.", "In accustomed to, to is a preposition, so use a gerund."),
      question("gerunds-infinitives-gerunds-after-prepositions-l4-r8", [
        "The organisation is capable of responding quickly when a safety issue is reported.",
        "We left the site without disturbing the equipment that was still being tested.",
        "The new rules prevent contractors from removing materials before approval.",
        "The audit is aimed at identifying repeated problems in the process.",
      ], "He insisted on to review the final version before it was sent to the printer.", 1, "He insisted on reviewing the final version before it was sent to the printer.", "On is a preposition after insist on, so use a gerund."),
      question("gerunds-infinitives-gerunds-after-prepositions-l4-r9", [
        "The proposal was rejected for failing to address the needs of smaller schools.",
        "She succeeded in persuading the board to publish the full report.",
        "The team is committed to maintaining the service throughout the winter.",
        "The technician left without disconnecting the backup power supply.",
      ], "We look forward to hear how the pilot performs in a larger group.", 3, "We look forward to hearing how the pilot performs in a larger group.", "In look forward to, to is a preposition and is followed by a gerund."),
      question("gerunds-infinitives-gerunds-after-prepositions-l4-r10", [
        "The company is interested in expanding its apprenticeship programme next year.",
        "The chair thanked the staff for responding so quickly to the emergency.",
        "They objected to being asked to approve the proposal without seeing the costs.",
        "The report is focused on preventing similar failures in future.",
      ], "We succeeded in to identify the source of the interference before the deadline.", 4, "We succeeded in identifying the source of the interference before the deadline.", "In is a preposition after succeed in, so use a gerund."),
    ],
  },
];
