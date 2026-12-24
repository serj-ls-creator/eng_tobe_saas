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

export const verbsFollowedInfinitivesMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use to + the base verb after common verbs such as want, hope, plan and decide.",
    items: [
      question("gerunds-infinitives-verbs-followed-infinitives-l1-r1", [
        "They hope to visit the new science centre this weekend.",
        "I need to replace the batteries in the kitchen clock.",
        "Mia wants to learn how to make fresh pasta.",
        "We agreed to meet outside the station at noon.",
      ], "He decided taking the earlier train to avoid the crowds.", 0, "He decided to take the earlier train to avoid the crowds.", "Decide is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l1-r2", [
        "The family plans to move closer to the coast next year.",
        "She promised to bring the spare key after work.",
        "I would like to order a cup of tea, please.",
        "The students hope to hear the results before Friday.",
      ], "Our neighbours expect receiving the parcel before lunchtime.", 1, "Our neighbours expect to receive the parcel before lunchtime.", "Expect is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l1-r3", [
        "He chose to sit near the window on the long coach journey.",
        "We arranged to have lunch after the interview.",
        "I hope to find a quieter place to study.",
        "They offered to carry the boxes up the stairs.",
      ], "Nora wants buying a second-hand bicycle for the summer.", 2, "Nora wants to buy a second-hand bicycle for the summer.", "Want is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l1-r4", [
        "She decided to take the afternoon bus home.",
        "The guide offered to show us the oldest part of the building.",
        "We need to check the address before sending the parcel.",
        "He promised to call as soon as he reached the hotel.",
      ], "I would like ordering a small salad with the soup.", 3, "I would like to order a small salad with the soup.", "Would like is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l1-r5", [
        "They agreed to share a taxi to the airport.",
        "She hopes to study architecture after school.",
        "My brother plans to paint the spare room next month.",
        "The shop promised to deliver the desk by Thursday.",
      ], "We decided going to the market before it became busy.", 4, "We decided to go to the market before it became busy.", "Decide takes a to-infinitive, not a gerund."),
      question("gerunds-infinitives-verbs-followed-infinitives-l1-r6", [
        "I want to check the timetable before we leave.",
        "The children were excited to see the animals at the farm.",
        "He expects to finish the drawing tonight.",
        "They chose to stay in a guesthouse outside the city.",
      ], "The receptionist agreed helping us find a nearby pharmacy.", 0, "The receptionist agreed to help us find a nearby pharmacy.", "Agree is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l1-r7", [
        "The mechanic hopes to repair the bicycle by lunchtime.",
        "She wants to bring her camera to the concert.",
        "We arranged to speak with the caretaker after lunch.",
        "He learned to swim at the community pool.",
      ], "Maya offered carrying the groceries while I opened the door.", 1, "Maya offered to carry the groceries while I opened the door.", "Offer is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l1-r8", [
        "The players trained hard to prepare for the final.",
        "I need to write a short note before class.",
        "They hope to arrive before the museum closes.",
        "She decided to stay at the hotel one more night.",
      ], "He promised returning the library books before the weekend.", 2, "He promised to return the library books before the weekend.", "Promise is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l1-r9", [
        "We plan to open the new room in June.",
        "It was kind of you to help carry the boxes.",
        "The children expect to see their cousins during the holiday.",
        "I would like to speak to the manager about my booking.",
      ], "They agreed meeting us beside the museum entrance.", 3, "They agreed to meet us beside the museum entrance.", "Agree is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l1-r10", [
        "She wants to learn how to use the new software.",
        "We hope to receive the tickets by post.",
        "He chose to take the earlier train.",
        "The teacher asked the class to open their books.",
      ], "I decided not going out because the roads were icy.", 4, "I decided not to go out because the roads were icy.", "Put not before the to-infinitive after decide: decided not to go."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use infinitives after a wider range of verbs, including refuse, manage, afford and arrange.",
    items: [
      question("gerunds-infinitives-verbs-followed-infinitives-l2-r1", [
        "The hikers managed to reach the cabin before the snow began.",
        "She refused to discuss the private matter in public.",
        "We arranged to collect the repaired chairs on Monday.",
        "He cannot afford to replace his laptop this month.",
      ], "The witness denied to see the car near the crossing.", 0, "The witness denied seeing the car near the crossing.", "Deny is followed by a gerund, unlike refuse, manage and arrange. This is a contrast with a gerund-taking verb."),
      question("gerunds-infinitives-verbs-followed-infinitives-l2-r2", [
        "The company expects to announce its new schedule tomorrow.",
        "I forgot to lock the back door before I left.",
        "They threatened to cancel the booking if the deposit was not paid.",
        "She volunteered to organise the refreshments for the meeting.",
      ], "Our neighbours agreed helping us move the piano downstairs.", 1, "Our neighbours agreed to help us move the piano downstairs.", "Agree is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l2-r3", [
        "The committee decided to postpone the vote until next week.",
        "We hope to finish testing the device before Thursday.",
        "The technician managed to restore the missing files.",
        "He offered to drive us to the station after dinner.",
      ], "The publisher considered to print a revised edition next year.", 2, "The publisher considered printing a revised edition next year.", "Consider is followed by a gerund, not a to-infinitive. This item contrasts a gerund-taking verb with the target pattern."),
      question("gerunds-infinitives-verbs-followed-infinitives-l2-r4", [
        "She intends to apply for the research placement in April.",
        "The passenger asked the driver to stop near the next corner.",
        "They expect to hear the final decision later this month.",
        "We chose to take a quieter route through the village.",
      ], "He failed answering the final question on the form.", 3, "He failed to answer the final question on the form.", "Fail is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l2-r5", [
        "I cannot afford to miss another day of training.",
        "She agreed to send the photographs after work.",
        "The manager reminded us to bring photo identification.",
        "They planned to stay overnight near the airport.",
      ], "The builder expects completing the repairs by the end of the week.", 4, "The builder expects to complete the repairs by the end of the week.", "Expect is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l2-r6", [
        "The students decided to hold their exhibition in the library.",
        "We managed to find a table near the stage.",
        "The charity hopes to raise enough money for new equipment.",
        "He refused to sign the form until he had read it carefully.",
      ], "The guide suggested to visit the tower before noon.", 0, "The guide suggested visiting the tower before noon.", "Suggest is followed by a gerund, not a to-infinitive. This is a contrast with the target verb pattern."),
      question("gerunds-infinitives-verbs-followed-infinitives-l2-r7", [
        "They offered to store our luggage until the room was ready.",
        "She hopes to become a wildlife photographer one day.",
        "The caretaker agreed to unlock the side entrance.",
        "I expect to receive a reply before the end of the week.",
      ], "We arranged meeting the architect at the site on Friday.", 1, "We arranged to meet the architect at the site on Friday.", "Arrange is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l2-r8", [
        "The flight crew prepared to land as the storm approached.",
        "She pretended to understand the complicated directions.",
        "He chose to remain at the office until the report was finished.",
        "We decided to invite the whole team to the opening.",
      ], "The driver avoided to use the flooded road after the storm.", 2, "The driver avoided using the flooded road after the storm.", "Avoid is followed by a gerund. This item contrasts a gerund-taking verb with the target pattern."),
      question("gerunds-infinitives-verbs-followed-infinitives-l2-r9", [
        "Mina learned to operate the printing press during her first week.",
        "The council expects to publish the inspection results shortly.",
        "We volunteered to help with the community garden on Saturday.",
        "The staff refused to leave until the alarm had been checked.",
      ], "He managed repairing the broken latch without replacing the whole door.", 3, "He managed to repair the broken latch without replacing the whole door.", "Manage is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l2-r10", [
        "The museum plans to reopen its upper gallery in September.",
        "They threatened to report the damage to the building manager.",
        "She hopes to hear from the scholarship committee soon.",
        "I would like to reserve two seats near the aisle.",
      ], "We cannot afford buying new instruments for every classroom.", 4, "We cannot afford to buy new instruments for every classroom.", "Afford is followed by a to-infinitive."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Check infinitives after verbs with objects, reporting verbs and verbs of effort or intention.",
    items: [
      question("gerunds-infinitives-verbs-followed-infinitives-l3-r1", [
        "The supervisor encouraged the apprentices to ask questions about the new procedure.",
        "She reminded her brother to collect the parcel before the shop closed.",
        "We persuaded the caretaker to let us inspect the old theatre.",
        "The doctor advised the patient to avoid strenuous exercise for a few days.",
      ], "The director instructed the staff storing the original forms securely.", 0, "The director instructed the staff to store the original forms securely.", "Instruct + object is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l3-r2", [
        "They asked the technician to check the connection before restarting the server.",
        "I expected the delivery to arrive before noon.",
        "The teacher warned the class not to touch the display case.",
        "She persuaded her neighbour to look after the plants while she was away.",
      ], "The organiser invited us attending the rehearsal on Thursday evening.", 1, "The organiser invited us to attend the rehearsal on Thursday evening.", "Invite + object is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l3-r3", [
        "The trainer encouraged the runners to pace themselves during the first lap.",
        "He reminded me to save a copy of the updated file.",
        "We warned the visitors not to cross the marked boundary.",
        "The court ordered the company to provide the missing records.",
      ], "The new evidence prompted the panel reconsider its earlier conclusion.", 2, "The new evidence prompted the panel to reconsider its earlier conclusion.", "Prompt + object is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l3-r4", [
        "The manager asked us to submit the expense forms by Monday.",
        "They expected the repairs to take at least two days.",
        "She taught her son to read a simple street map.",
        "I persuaded the committee to reconsider the proposed route.",
      ], "The security officer warned the visitors not enter the restricted area.", 3, "The security officer warned the visitors not to enter the restricted area.", "Warn + object takes a to-infinitive; in a negative, use not to."),
      question("gerunds-infinitives-verbs-followed-infinitives-l3-r5", [
        "The company expects its suppliers to follow the updated safety standards.",
        "We encouraged the new volunteers to share their suggestions.",
        "The dentist advised him to book a follow-up appointment.",
        "They invited the local historian to introduce the exhibition.",
      ], "The editor suggested the writer to shorten the introduction.", 4, "The editor suggested that the writer should shorten the introduction.", "Suggest can take a that-clause, but not an object followed directly by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l3-r6", [
        "She reminded the guests to leave their coats in the hallway.",
        "The guide showed us how to use the ticket machine.",
        "We asked the landlord to repair the broken stair light.",
        "The committee allowed the researcher to present the findings first.",
      ], "The coach made the players to run another lap after practice.", 0, "The coach made the players run another lap after practice.", "Make + object takes a bare infinitive in the active voice, not a to-infinitive. This is a contrast with verbs that take object + to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l3-r7", [
        "The clerk asked the customer to sign beside the highlighted section.",
        "He persuaded his sister to apply for the scholarship.",
        "The doctor warned the hikers not to drink from the stream.",
        "We expected the new route to reduce delays in the town centre.",
      ], "She reminded to bring the signed permission form to the office.", 1, "She reminded me to bring the signed permission form to the office.", "Remind normally needs an object before the to-infinitive: remind someone to do something."),
      question("gerunds-infinitives-verbs-followed-infinitives-l3-r8", [
        "The chair invited both candidates to explain their proposals.",
        "The new instructions require each visitor to show identification.",
        "I advised the team to check the measurements before ordering materials.",
        "They encouraged residents to report damaged streetlights online.",
      ], "The guard let the delivery driver to use the service entrance.", 2, "The guard let the delivery driver use the service entrance.", "Let + object takes a bare infinitive. By contrast, advise + object takes a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l3-r9", [
        "Her parents taught her to swim at the community pool.",
        "The manager expects everyone to arrive a few minutes early.",
        "We asked the caretaker to check the heating before the guests arrived.",
        "The judge ordered the witness to answer the question directly.",
      ], "They persuaded their neighbours joining the residents' association.", 3, "They persuaded their neighbours to join the residents' association.", "Persuade + object is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l3-r10", [
        "The lecturer encouraged the audience to question the source of each claim.",
        "I reminded the children to turn off the lights before leaving.",
        "The company expects its staff to complete the course by June.",
        "She asked her colleague to review the figures once more.",
      ], "The patient was advised drinking more water during the hot weather.", 4, "The patient was advised to drink more water during the hot weather.", "In the passive, advise is followed by a to-infinitive."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Use infinitives in complex reporting, passive and perfect constructions after the appropriate verbs.",
    items: [
      question("gerunds-infinitives-verbs-followed-infinitives-l4-r1", [
        "The analyst appeared to have overlooked a clause in the original agreement.",
        "They claimed to have delivered the equipment before the deadline.",
        "The witness seemed to recognise the person standing by the entrance.",
        "She pretended not to notice the discrepancy in the figures.",
      ], "The spokesperson denied to have received the report before the announcement.", 0, "The spokesperson denied having received the report before the announcement.", "Deny is followed by a gerund, including a perfect gerund for an earlier action."),
      question("gerunds-infinitives-verbs-followed-infinitives-l4-r2", [
        "The panel expects the revised estimate to be submitted by Thursday.",
        "The researcher persuaded the participants to complete a second survey.",
        "The witness claimed to have seen the vehicle leave the car park.",
        "The company intends to expand its regional offices next year.",
      ], "The contractor was instructed removing all equipment from the site.", 1, "The contractor was instructed to remove all equipment from the site.", "In the passive, instruct is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l4-r3", [
        "The archivist appears to have found a second copy in an uncatalogued box.",
        "The chair urged the members to consider the long-term effects of the change.",
        "The applicants were required to provide references from two employers.",
        "The manufacturer claims to have tested every component under pressure.",
      ], "The reviewer recommended the publisher to include a fuller account of the method.", 2, "The reviewer advised the publisher to include a fuller account of the method.", "Recommend normally takes a gerund or a that-clause, not an object + to-infinitive. Advise + object + to-infinitive is correct."),
      question("gerunds-infinitives-verbs-followed-infinitives-l4-r4", [
        "The committee agreed to reconsider the proposal after receiving the new evidence.",
        "She managed to persuade the supplier to replace the faulty parts.",
        "The report seems to have omitted several relevant dates.",
        "We expected the negotiations to continue into the following week.",
      ], "The board decided postponing the vote until its legal advisers had responded.", 3, "The board decided to postpone the vote until its legal advisers had responded.", "Decide is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l4-r5", [
        "The new evidence led the investigators to reopen the case.",
        "They warned the passengers not to approach the damaged section of track.",
        "The director reminded the cast to return their costumes after the final performance.",
        "The applicant claimed to have completed the course in the previous year.",
      ], "The consultant suggested the company to revise its data-retention policy.", 4, "The consultant suggested that the company should revise its data-retention policy.", "Suggest can take a that-clause, but not an object followed directly by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l4-r6", [
        "The proposal appears to have been based on an outdated population estimate.",
        "The chair asked the secretary to circulate the minutes before Friday.",
        "The tenants were persuaded to accept a later date for the inspection.",
        "We expect the revised system to be operating by the end of the month.",
      ], "The evidence made the investigators to reconsider their original explanation.", 0, "The evidence made the investigators reconsider their original explanation.", "Active make + object takes the bare infinitive, unlike persuade or ask + object."),
      question("gerunds-infinitives-verbs-followed-infinitives-l4-r7", [
        "The witness claimed to have heard a second vehicle arrive shortly afterwards.",
        "The new regulations require all contractors to wear protective footwear.",
        "She encouraged the interns to question any figures they could not verify.",
        "The department expects the review to identify gaps in the current process.",
      ], "The chair suggested the committee to postpone the decision until Monday.", 1, "The chair suggested that the committee postpone the decision until Monday.", "Suggest does not take object + to-infinitive. It can take a that-clause or a gerund."),
      question("gerunds-infinitives-verbs-followed-infinitives-l4-r8", [
        "The files appear to have been copied before the server was disconnected.",
        "The review panel invited the authors to respond to each point in writing.",
        "He failed to submit the required declaration with his application.",
        "The survey is intended to measure how residents use the new service.",
      ], "The supplier was required providing proof of insurance before work began.", 2, "The supplier was required to provide proof of insurance before work began.", "In the passive, require is followed by a to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l4-r9", [
        "The chair persuaded the board to publish the full set of findings.",
        "The technicians seem to have identified the source of the interference.",
        "She refused to make a statement before speaking to her solicitor.",
        "The updated plan is expected to reduce the number of delays.",
      ], "The researchers succeeded to replicate the results in a second trial.", 3, "The researchers succeeded in replicating the results in a second trial.", "Succeed is followed by in + gerund, not a direct to-infinitive."),
      question("gerunds-infinitives-verbs-followed-infinitives-l4-r10", [
        "The agency warned residents not to enter the area until the inspection was complete.",
        "The panel expects the final report to include the interview transcripts.",
        "The defendant was ordered to return the documents before the hearing.",
        "The engineer appears to have discovered why the sensor failed.",
      ], "The company claimed having resolved the issue before customers reported it.", 4, "The company claimed to have resolved the issue before customers reported it.", "Claim is followed by a to-infinitive; use the perfect infinitive to refer to an earlier action."),
    ],
  },
];
