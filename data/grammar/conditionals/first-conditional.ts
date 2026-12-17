import type { MistakeLevel, MistakeOption, MistakeRound } from "@/data/grammar/types";

type FiveSentences = [string, string, string, string, string];

function question(
  id: string,
  sentences: FiveSentences,
  incorrectIndex: number,
  correction: string,
  explanation: string,
): MistakeRound {
  const options: MistakeOption[] = sentences.map((text, index) => index === incorrectIndex
    ? { text, incorrect: true, correction, explanation }
    : { text, incorrect: false });

  return { id, options };
}

export const firstConditionalMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use the present simple after if and will + base verb for a real future result.",
    items: [
      question("conditionals-first-conditional-l1-r1", [
        "If the museum is open on Sunday, we will visit the new exhibition.",
        "If Ella finishes her homework early, she will watch a film.",
        "If it will rain tomorrow, we will move the picnic indoors.",
        "I will bring a jacket if the evening gets cold.",
        "If the traffic is heavy, the coach will take a different route."
      ], 2, "If it rains tomorrow, we will move the picnic indoors.", "Use the present simple after if, even when the condition refers to the future."),
      question("conditionals-first-conditional-l1-r2", [
        "If the team wins tonight, the players will celebrate together.",
        "If the library is busy, we will study in the café.",
        "Ava will call the clinic if her symptoms get worse.",
        "If the path is clear, the guide will lead us to the lake.",
        "If the parcel arrives before noon, I collect it from reception."
      ], 4, "If the parcel arrives before noon, I will collect it from reception.", "Add will to the result clause for this particular future possibility."),
      question("conditionals-first-conditional-l1-r3", [
        "If we leave now, we will reach the station on time.",
        "If she will finish the report tonight, she will send it in the morning.",
        "If the weather improves, the children will play outside.",
        "If the printer runs out of ink, it will stop printing.",
        "The café will stay open late if the concert ends after ten."
      ], 1, "If she finishes the report tonight, she will send it in the morning.", "Use the present simple finishes in the if-clause, not will finish."),
      question("conditionals-first-conditional-l1-r4", [
        "If Mark misses the train, he will misses the interview.",
        "We will take the coastal road if the bridge is open.",
        "If the dog hears thunder, it will hide under the table.",
        "If Nina finds her notes, she will bring them to class.",
        "If you book today, the hotel will hold the room for you."
      ], 0, "If Mark misses the train, he will miss the interview.", "Use the base form miss after will."),
      question("conditionals-first-conditional-l1-r5", [
        "If you need a receipt, the cashier will print one for you.",
        "We will order a taxi if the last bus leaves before we arrive.",
        "If Sam feels better tomorrow, he will join the walk.",
        "If the weather gets worse, the match will be cancel.",
        "If the parcel is too large, the driver will leave it at the depot."
      ], 3, "If the weather gets worse, the match will be cancelled.", "Use will be + past participle for the passive result: will be cancelled."),
      question("conditionals-first-conditional-l1-r6", [
        "If we finish the project by Friday, we will present it to the class.",
        "The shop will refund your ticket if the show is cancelled.",
        "I will keep the window open if the room gets too warm.",
        "If the river rises, the council will close the lower footpath.",
        "If the heating system fail again tonight, the landlord will send a technician."
      ], 4, "If the heating system fails again tonight, the landlord will send a technician.", "The singular subject heating system takes -s in the present simple: fails."),
      question("conditionals-first-conditional-l1-r7", [
        "If the parcel arrives today, I will take it to the post office.",
        "If the café has a free table, we will eat there.",
        "If you don't brings your ID, the receptionist will not let you in.",
        "If you follow the signs, you will find the entrance.",
        "We will move the meeting if the room is unavailable."
      ], 2, "If you don't bring your ID, the receptionist will not let you in.", "Use the base form bring after don't."),
      question("conditionals-first-conditional-l1-r8", [
        "If the appointment runs late we will text you.",
        "If you see a blue sign, turn left at the next street.",
        "I will send the photos if the upload finishes tonight.",
        "If Leo finds a cheaper ticket, he will book it straight away.",
        "If the meeting ends early, we will have time for lunch."
      ], 0, "If the appointment runs late, we will text you.", "Use a comma after an if-clause that begins the sentence."),
      question("conditionals-first-conditional-l1-r9", [
        "If the queue is short, we will buy our tickets at the desk.",
        "Mum will pick us up if the last train is cancelled.",
        "If you send the address, I will add it to the invitation.",
        "If the forecast will change, we will update the travel plan.",
        "If the lights go out, the backup system will start."
      ], 3, "If the forecast changes, we will update the travel plan.", "Use the present simple changes after if for a future condition."),
      question("conditionals-first-conditional-l1-r10", [
        "If the soup is too salty, I will make another pot.",
        "If you leave now, you catch the last bus.",
        "The coach will wait if the group is delayed.",
        "I will save you a seat if you arrive before the doors open.",
        "If Ben gets home before six, he will cook dinner."
      ], 1, "If you leave now, you will catch the last bus.", "Use will + base verb in the result clause for this future outcome."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Check negatives, questions, clause order and future time expressions in real possibilities.",
    items: [
      question("conditionals-first-conditional-l2-r1", [
        "The shop will stay open if enough customers arrive.",
        "If my brother don't leave now, he will miss the coach.",
        "If you do not save the changes, the computer will lose them.",
        "We will visit the gallery if it opens before noon.",
        "If the lake is calm tomorrow, we will hire a small boat."
      ], 1, "If my brother doesn't leave now, he will miss the coach.", "Use doesn't with the singular subject my brother, followed by the base verb leave."),
      question("conditionals-first-conditional-l2-r2", [
        "If the battery is fully charged, the camera will last all day.",
        "The match will continue if the referee sees no danger.",
        "If the ticket office closes, you can buy a pass online.",
        "We'll wait at the café until the rain will stop.",
        "If the road is clear, the delivery van will arrive by lunchtime."
      ], 3, "We'll wait at the café until the rain stops.", "Use the present simple after until for a future time clause."),
      question("conditionals-first-conditional-l2-r3", [
        "If you forget your pass, the guard won't lets you in.",
        "If the restaurant has a table outside, we will sit there.",
        "The printer will start if you press the green button.",
        "If the train is delayed, passengers can use their tickets tomorrow.",
        "I will call the office if the payment does not go through."
      ], 0, "If you forget your pass, the guard won't let you in.", "Use the base form let after won't."),
      question("conditionals-first-conditional-l2-r4", [
        "We will take the earlier flight if the airline changes our booking.",
        "If you bring your notes, the tutor will help you revise.",
        "If the parcel is marked fragile, the courier will handle it carefully.",
        "If the hall is full, the organisers will open another room.",
        "If the shop closes early we will order the supplies online."
      ], 4, "If the shop closes early, we will order the supplies online.", "Use a comma after an if-clause at the beginning of the sentence."),
      question("conditionals-first-conditional-l2-r5", [
        "If Mia finishes work on time, she will meet us at the station.",
        "If you need extra time, the teacher can extend the deadline.",
        "What will you do if the flight will be delayed?",
        "If the road floods, the police will close the bridge.",
        "I will leave a message if nobody answers the phone."
      ], 2, "What will you do if the flight is delayed?", "Use the present simple in the if-clause, including in a question about a future possibility."),
      question("conditionals-first-conditional-l2-r6", [
        "If the booking form is incomplete, the office will return it.",
        "If the taxi arrives before eight, we will catch the first ferry.",
        "The picnic will move indoors if it rains this afternoon.",
        "If the package arrives after five, we collect it the next morning.",
        "If the supplier delivers the chairs tomorrow, we will set up the room."
      ], 3, "If the package arrives after five, we will collect it the next morning.", "Add will to the result clause for this particular future plan."),
      question("conditionals-first-conditional-l2-r7", [
        "If you have a question, you can speak to the technician.",
        "If we finish ahead of time, we can leaves early.",
        "The guide will change the route if the path becomes unsafe.",
        "If the food is ready soon, the guests may eat in the garden.",
        "If the traffic clears, we might reach the venue before the doors open."
      ], 1, "If we finish ahead of time, we can leave early.", "Use the base form leave after the modal verb can."),
      question("conditionals-first-conditional-l2-r8", [
        "If the wind gets stronger, the ferry may be cancelled.",
        "If the tickets sell out, we will watch the match at home.",
        "We can use the side entrance if the front door is locked.",
        "If the teacher gives us a break, we will get some water.",
        "If they will need help, call the duty manager."
      ], 4, "If they need help, call the duty manager.", "Use the present simple in the if-clause; the imperative is a valid result form."),
      question("conditionals-first-conditional-l2-r9", [
        "If you leave your number, the receptionist will call you back.",
        "The match may start late if the referee checks the field again.",
        "If I won't get the confirmation by noon, I will contact the hotel.",
        "We will change platforms if the station announces a delay.",
        "If the new software works, the team will install it next week."
      ], 2, "If I don't get the confirmation by noon, I will contact the hotel.", "Use don't get in the if-clause, not won't get."),
      question("conditionals-first-conditional-l2-r10", [
        "We will reserve the larger room if the group will confirm by Friday.",
        "The office will send a reminder if your form is incomplete.",
        "If you need a map, the guide will give you one.",
        "If the temperature falls tonight, the lake may freeze near the shore.",
        "If the caretaker unlocks the gate, visitors can enter the garden."
      ], 0, "We will reserve the larger room if the group confirms by Friday.", "Use the present simple in a future if-clause, not will confirm."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Choose suitable result forms and keep verb forms correct in longer future conditions.",
    items: [
      question("conditionals-first-conditional-l3-r1", [
        "If the river rises overnight, the council may close the lower road.",
        "If the inspection goes well, the building can reopen on Monday.",
        "The manager will approve the purchase if the price stays within budget.",
        "If the parcel is delayed, I will collect it from the depot.",
        "If the engineers will find the fault, they will repair it before the launch."
      ], 4, "If the engineers find the fault, they will repair it before the launch.", "Use the present simple find after if, even though the condition refers to the future."),
      question("conditionals-first-conditional-l3-r2", [
        "The team will reschedule the test if the equipment is not ready.",
        "If you see Sam at the conference, tell him about the schedule change.",
        "If guests arrive after ten, asks them to use the side entrance.",
        "If the booking is confirmed today, the hotel will send a receipt.",
        "If a passenger needs assistance, the crew can help."
      ], 2, "If guests arrive after ten, ask them to use the side entrance.", "Use the base form ask for an imperative result; imperatives do not take -s."),
      question("conditionals-first-conditional-l3-r3", [
        "If the supply truck arrives early, the kitchen will prepare lunch before noon.",
        "The technician can replace the cable if the test identifies a fault.",
        "If our train arrives early, we may have time for breakfast.",
        "If the forecast is accurate, the match might cancelled.",
        "If the label comes off, the warehouse will check the item number."
      ], 3, "If the forecast is accurate, the match might be cancelled.", "Use might be + past participle to form a passive possibility."),
      question("conditionals-first-conditional-l3-r4", [
        "The guide will call the group if the weather changes suddenly.",
        "If you submit the request today, the office could processes it tomorrow.",
        "If the driver takes the tunnel, she will avoid the city centre.",
        "If the new filter works, the machine may run more quietly.",
        "If the museum adds a late opening, visitors will need to book ahead."
      ], 1, "If you submit the request today, the office could process it tomorrow.", "Use the base form process after the modal verb could."),
      question("conditionals-first-conditional-l3-r5", [
        "If you will send the form before Friday, the office can process it next week.",
        "If the registration arrives by Thursday, the venue will reserve a seat.",
        "When the delivery arrives, we will check every item against the list.",
        "The event will move to the sports hall if the field is too wet.",
        "If the printer has enough paper, it will finish the report tonight."
      ], 0, "If you send the form before Friday, the office can process it next week.", "Use the present simple send after if, not will send."),
      question("conditionals-first-conditional-l3-r6", [
        "If the repair costs too much, the owner may replace the appliance.",
        "If the courier reaches the depot before six, the parcel will go out tonight.",
        "If the manager will approve the report, I will email it this afternoon.",
        "If the glass arrives intact, the gallery can display the sculpture.",
        "The match will start on time if the officials arrive soon."
      ], 2, "If the manager approves the report, I will email it this afternoon.", "Use the present simple approves in the if-clause, not will approve."),
      question("conditionals-first-conditional-l3-r7", [
        "If the director is available, we will ask for a decision.",
        "If you can attend the briefing, let the organiser know by noon.",
        "The chef may change the menu if a supplier misses the delivery.",
        "If the repairs are complete by Friday, the tenants can move back in.",
        "If we will get the results today, the doctor may call this evening."
      ], 4, "If we get the results today, the doctor may call this evening.", "Use the present simple get after if; may belongs in the result clause."),
      question("conditionals-first-conditional-l3-r8", [
        "If the road remains open, the coach will reach the village before dark.",
        "If neither options suit you, we will offer an alternative.",
        "The editor can publish the article if the writer approves the changes.",
        "If a seat becomes available, the usher will show you to it.",
        "If either option suits you, we will book it this afternoon."
      ], 1, "If neither option suits you, we will offer an alternative.", "Neither is singular here, so use the singular noun option and verb suits."),
      question("conditionals-first-conditional-l3-r9", [
        "If you take the express route tomorrow, you would arrive before nine.",
        "If the temperature drops overnight, the pipes may freeze.",
        "We will open another checkout if the queue gets longer.",
        "If the witness remembers the number, the officer can identify the vehicle.",
        "If Nia books the earlier ferry, she will reach the island before lunch."
      ], 0, "If you take the express route tomorrow, you will arrive before nine.", "This is a real future possibility, so use will in the result rather than would."),
      question("conditionals-first-conditional-l3-r10", [
        "The museum may extend its hours if the exhibition attracts more visitors.",
        "If the museum receives the donation by Friday, it will add the collection to its catalogue.",
        "If you need a quiet space, the library can reserve a study room.",
        "If the replacement does not arrives by Friday, we will contact the supplier.",
        "If the technician finds a loose wire, she will repair it immediately."
      ], 3, "If the replacement does not arrive by Friday, we will contact the supplier.", "Use the base form arrive after does not."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle errors with complex subjects, passive forms, modals and future time clauses.",
    items: [
      question("conditionals-first-conditional-l4-r1", [
        "If the forecast improves by morning, the crew can work outside.",
        "If several witnesses confirm the account, the inquiry can move forward.",
        "If the new policy takes effect in July, staff will receive updated guidance.",
        "If the board will approve the budget at tomorrow's meeting, the renovation will begin in May.",
        "The courier may leave the parcel with a neighbour if nobody answers the door."
      ], 3, "If the board approves the budget at tomorrow's meeting, the renovation will begin in May.", "Use the present simple approves in the if-clause, even with a specific future time."),
      question("conditionals-first-conditional-l4-r2", [
        "If an applicant doesn't provides references, the application may be rejected.",
        "If the original receipt is missing, the shop will ask for another proof of purchase.",
        "If the road is closed after the storm, local buses will use another route.",
        "The committee can review the proposal if the chair requests another meeting.",
        "If the supplier changes the delivery date, we will update the schedule."
      ], 0, "If an applicant doesn't provide references, the application may be rejected.", "Use the base form provide after doesn't."),
      question("conditionals-first-conditional-l4-r3", [
        "If the supplier cannot meet the deadline, the project may be delayed.",
        "If the documents are signed before noon, the office will send copies to both parties.",
        "If the payment clears today, the supplier will ship the equipment tomorrow.",
        "The venue will refund the deposit if the event is cancelled.",
        "If either of the pilots feel unwell, the airline will assign a replacement."
      ], 4, "If either of the pilots feels unwell, the airline will assign a replacement.", "Either is singular, so use feels with either of the pilots."),
      question("conditionals-first-conditional-l4-r4", [
        "The supplier can send a substitute if the original part is unavailable.",
        "If the inspection reveals a safety issue, the site may remain closed.",
        "If the supplier delivers the components on time, production can resumes on Monday.",
        "If a security update is installed tonight, the system will restart automatically.",
        "If the report is approved, it will be shared with the whole department."
      ], 2, "If the supplier delivers the components on time, production can resume on Monday.", "Use the base form resume after the modal verb can."),
      question("conditionals-first-conditional-l4-r5", [
        "If the alarm sounds during the test, the technician will record the time.",
        "If the witness remembers the registration number, the officer may identifies the vehicle.",
        "If the software detects a duplicate, it will flag the entry for review.",
        "If the council approves the plan, construction will begin in September.",
        "The archivist can release the records if the family gives permission."
      ], 1, "If the witness remembers the registration number, the officer may identify the vehicle.", "Use the base form identify after the modal verb may."),
      question("conditionals-first-conditional-l4-r6", [
        "If the committee reach a decision before noon, I will notify you immediately.",
        "The system can issue a new pass if the old one stops working.",
        "If the first supplier declines, we may contact the backup company.",
        "If a passenger asks for assistance, the crew will help them.",
        "If the road remains open, the coach can reach the village before dark."
      ], 0, "If the committee reaches a decision before noon, I will notify you immediately.", "Committee is a singular collective noun here, so use reaches."),
      question("conditionals-first-conditional-l4-r7", [
        "If you submit the form by 5 p.m., the portal will send you a confirmation.",
        "The team may postpone the launch if the final test identifies a fault.",
        "If the archive receives the signed copy, its staff can release the record.",
        "If the contract is signed tomorrow, the service will begins next week.",
        "If the candidate accepts the offer, the company will arrange a start date."
      ], 3, "If the contract is signed tomorrow, the service will begin next week.", "Use the base form begin after will."),
      question("conditionals-first-conditional-l4-r8", [
        "If the new scanner passes the safety check, the clinic can use it tomorrow.",
        "If a request arrives after the deadline, the panel may review it next month.",
        "If the laboratory finds a contaminant, the samples will be sealed.",
        "The company will publish the results if the auditors approve them.",
        "If the weather does not improve, the organisers may postpones the outdoor event."
      ], 4, "If the weather does not improve, the organisers may postpone the outdoor event.", "Use the base form postpone after the modal verb may."),
      question("conditionals-first-conditional-l4-r9", [
        "If the technician is available tomorrow, she may inspect the equipment.",
        "If the supplier will have the material in stock, the builders can finish the wall.",
        "The school will arrange another room if the hall is needed for an exam.",
        "We will notify the applicants if the committee reaches a decision before noon.",
        "If the shelves are sturdy, the archive can store the boxes there."
      ], 1, "If the supplier has the material in stock, the builders can finish the wall.", "Use the present simple has in the if-clause, not will have."),
      question("conditionals-first-conditional-l4-r10", [
        "I will send you the revised map if the route changes overnight.",
        "If a suitable apartment becomes available, the family can move next month.",
        "If the technician checks the wiring, she might finds the fault.",
        "If the venue is accessible, the organisers will welcome more visitors.",
        "The committee will publish the schedule if its members agree on the dates."
      ], 2, "If the technician checks the wiring, she might find the fault.", "Use the base form find after the modal verb might."),
    ],
  },
];
