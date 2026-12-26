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

export const possessiveNounsMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use apostrophe + s for singular possession and an apostrophe after regular plural nouns.",
    items: [
      question("nouns-possessive-nouns-l1-r1", [
        "The dog's bowl is beside the back door.",
        "Maya's notebook is on the front desk.",
        "The teacher's keys were left in the classroom.",
        "The cats' sleeping basket is near the radiator.",
      ], "Our neighbours car is parked beside the gate.", 0, "Our neighbours' car is parked beside the gate.", "Neighbours is a regular plural ending in s, so place the apostrophe after the s."),
      question("nouns-possessive-nouns-l1-r2", [
        "The children's backpacks were lined up beside the classroom door.",
        "My brother's bicycle needs a new front tyre.",
        "The students' essays are ready for feedback.",
        "The rabbit's hutch needs to be cleaned this afternoon.",
      ], "The actors costumes were ready before the performance.", 1, "The actors' costumes were ready before the performance.", "Actors is a regular plural ending in s, so add the apostrophe after the final s."),
      question("nouns-possessive-nouns-l1-r3", [
        "The bird's nest is hidden among the ivy.",
        "The children's coats are hanging by the entrance.",
        "Our neighbour's garden has several fruit trees.",
        "The players' uniforms were packed in separate bags.",
      ], "The geeses' feathers covered the riverbank.", 2, "The geese's feathers covered the riverbank.", "Geese is an irregular plural, so add apostrophe + s."),
      question("nouns-possessive-nouns-l1-r4", [
        "The museum's new entrance is on the east side.",
        "The mechanic's tools are stored in a locked cabinet.",
        "The girls' locker room is next to the gym.",
        "The horse's saddle was cleaned after the ride.",
      ], "The nurses break room is beside the courtyard.", 3, "The nurses' break room is beside the courtyard.", "Nurses is a regular plural ending in s, so put the apostrophe after s."),
      question("nouns-possessive-nouns-l1-r5", [
        "The baby's blanket was folded on the chair.",
        "The men's changing room is beside the swimming pool.",
        "The baker's shop opens before seven every morning.",
        "The children's playground is closed during the repairs.",
      ], "The visitors luggage was left at reception.", 4, "The visitors' luggage was left at reception.", "Visitors is a regular plural ending in s, so add an apostrophe after the final s."),
      question("nouns-possessive-nouns-l1-r6", [
        "The nurses' station is at the end of the corridor.",
        "The fox's tracks crossed the snowy path.",
        "My sister's train arrives just after noon.",
        "The boys' football is in the equipment shed.",
      ], "The womens' team is warming up outside.", 0, "The women's team is warming up outside.", "Women is an irregular plural and takes apostrophe + s."),
      question("nouns-possessive-nouns-l1-r7", [
        "The woman's coat was hanging behind the office door.",
        "The children's storybooks are arranged by reading level.",
        "The actor's name appeared in the programme.",
        "The bicycles' tyres were checked before the trip.",
      ], "The Smiths's garden is open to visitors.", 1, "The Smiths' garden is open to visitors.", "For a plural family name ending in s, put the apostrophe after s."),
      question("nouns-possessive-nouns-l1-r8", [
        "The chef's apron was hanging beside the kitchen door.",
        "The babies' blankets were washed in warm water.",
        "The men's jackets are on the hooks by the stairs.",
        "The teachers' lounge is being repainted this week.",
      ], "The three teachers's plans were approved.", 2, "The three teachers' plans were approved.", "Teachers is a regular plural ending in s, so the apostrophe follows the s."),
      question("nouns-possessive-nouns-l1-r9", [
        "The bus's rear window was covered with a layer of frost.",
        "The girls' bags were left in the changing room.",
        "The babies' room is at the end of the hall.",
        "My uncle's workshop is behind his house.",
      ], "The student's' answer was written in the margin.", 3, "The student's name was printed on the certificate.", "For the singular student, add apostrophe + s to form the possessive."),
      question("nouns-possessive-nouns-l1-r10", [
        "The children's library has a quiet reading corner.",
        "The student's answer was written in the margin.",
        "The dogs' leads are hanging beside the back gate.",
        "The woman's passport was returned to reception.",
      ], "The three nurse's uniforms were delivered.", 4, "The three nurses' uniforms were delivered.", "For the plural nurses, put the apostrophe after the final s."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Form possessives with irregular plurals, names, and nouns ending in s.",
    items: [
      question("nouns-possessive-nouns-l2-r1", [
        "The women's team practises twice a week.",
        "The class's final project will be displayed in the hall.",
        "The geese's feathers were scattered across the pond.",
        "The babies' bottles are stored in the top cupboard.",
      ], "The children room is next to reception.", 1, "The children's room is next to reception.", "Children is an irregular plural, so its possessive form is children's."),
      question("nouns-possessive-nouns-l2-r2", [
        "James's report includes the latest sales figures.",
        "The people's choice was recorded on the ballot.",
        "The students' questions were answered after the lecture.",
        "The foxes' den was found near the edge of the field.",
      ], "The men changing room is upstairs.", 2, "The men's changing room is upstairs.", "Men is an irregular plural and takes apostrophe + s."),
      question("nouns-possessive-nouns-l2-r3", [
        "The children's books were returned to the correct shelves.",
        "The class's photographs were included in the yearbook.",
        "The workers' meeting begins at half past eight.",
        "The men's changing area is temporarily closed.",
      ], "The employees locker area is beside the stairs.", 3, "The employees' locker area is beside the stairs.", "Employees is a regular plural ending in s, so add the apostrophe after s."),
      question("nouns-possessive-nouns-l2-r4", [
        "The bus's route was changed because of the parade.",
        "The Joneses' house is the last one on the left.",
        "The women's final starts at three o'clock.",
        "The children's questions were added to the discussion list.",
      ], "The teachers conference begins after lunch.", 4, "The teachers' conference begins after lunch.", "Teachers is a regular plural ending in s, so put the apostrophe after the final s."),
      question("nouns-possessive-nouns-l2-r5", [
        "The actresses' dressing room is beside the stage.",
        "The person's identification card was found near the lift.",
        "The women's luggage was stored in a separate carriage.",
        "The children's dentist works at the clinic on Pine Street.",
      ], "The two baby's blankets are clean and dry.", 0, "The two babies' blankets are clean and dry.", "Babies is a regular plural ending in s, so place the apostrophe after s."),
      question("nouns-possessive-nouns-l2-r6", [
        "The witness's statement was added to the case file.",
        "The mice's tunnel ran beneath the old shed.",
        "The students' union is organising a book exchange.",
        "The women's tournament begins next Saturday.",
      ], "The players changing rooms are downstairs.", 1, "The players' changing rooms are downstairs.", "Players is a regular plural ending in s, so the apostrophe follows the s."),
      question("nouns-possessive-nouns-l2-r7", [
        "The bus's engine was checked before the long journey.",
        "The children's dentist is away until Monday.",
        "The actresses' costumes were returned to the theatre.",
        "The fox's tracks led into the woods.",
      ], "The six months notice period begins in May.", 2, "The six months' notice period begins in May.", "For a plural time expression ending in s, place the apostrophe after s."),
      question("nouns-possessive-nouns-l2-r8", [
        "The church's roof was repaired after the storm.",
        "The people's belongings were kept in a secure room.",
        "The babies' names were printed on the welcome cards.",
        "The Smiths' garden is open to visitors this weekend.",
      ], "The two sisters's studio is on the corner.", 3, "The two sisters' studio is on the corner.", "Sisters is a regular plural ending in s, so use an apostrophe after the final s."),
      question("nouns-possessive-nouns-l2-r9", [
        "The men's coats were hanging in the entrance hall.",
        "The teacher's feedback helped me improve the essay.",
        "The actresses' performances received excellent reviews.",
        "The children's school is across from the park.",
      ], "The musicians's instruments were carried inside.", 4, "The musicians' instruments were carried inside.", "Musicians is a regular plural ending in s, so place the apostrophe after s."),
      question("nouns-possessive-nouns-l2-r10", [
        "The duchess's portrait hangs near the main staircase.",
        "The women's changing room is beside the pool.",
        "The three classes' projects will be displayed together.",
        "The sheep's wool was collected in early spring.",
      ], "The visitors's tickets are waiting at reception.", 0, "The visitors' tickets are waiting at reception.", "Visitors is a regular plural ending in s, so add the apostrophe after the final s."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use possessives with compound nouns, shared ownership, and time expressions.",
    items: [
      question("nouns-possessive-nouns-l3-r1", [
        "My sister-in-law's studio is above the bookshop.",
        "The editor-in-chief's decision was announced this morning.",
        "The passersby's comments were included in the report.",
        "The commander-in-chief's office is on the second floor.",
      ], "The guests coats were left in the foyer.", 1, "The guests' coats were left in the foyer.", "Guests is a regular plural ending in s, so place the apostrophe after the s."),
      question("nouns-possessive-nouns-l3-r2", [
        "My parents' bedroom is at the end of the hallway.",
        "The two sisters' shop sells handmade candles.",
        "The committee's minutes were circulated the following day.",
        "Alex and Jordan's apartment has a balcony overlooking the park.",
      ], "The cyclists helmets were stored in a separate locker.", 2, "The cyclists' helmets were stored in a separate locker.", "Cyclists is a regular plural ending in s, so add the apostrophe after the final s."),
      question("nouns-possessive-nouns-l3-r3", [
        "The editor-in-chief's notes were sent to every writer.",
        "We need two weeks' notice before cancelling the booking.",
        "My brother's and sister's bicycles are both in the garage.",
        "The passerby's umbrella was left on the bus.",
      ], "The gardeners tools were returned before sunset.", 3, "The gardeners' tools were returned before sunset.", "For a regular plural possessive, place the apostrophe after the final s."),
      question("nouns-possessive-nouns-l3-r4", [
        "The mother-in-law's recipe has been in the family for years.",
        "The three-day conference's final session begins at noon.",
        "Rita and Sam's project received the highest mark.",
        "The commanders-in-chief's announcement was read aloud.",
      ], "The nurses station was moved downstairs.", 4, "The nurses' station was moved downstairs.", "For the plural nurses, put the apostrophe after the final s."),
      question("nouns-possessive-nouns-l3-r5", [
        "The women's and men's teams share the same training field.",
        "My aunt-in-law's paintings are displayed in the gallery.",
        "The company's three-month review begins in September.",
        "The two actors' dressing rooms are on different floors.",
      ], "The pupils exercise books are on the shelf.", 0, "The pupils' exercise books are on the shelf.", "Pupils is a regular plural ending in s, so add an apostrophe after s."),
      question("nouns-possessive-nouns-l3-r6", [
        "The couple's house overlooks the river.",
        "Mia's and Leo's bicycles are parked at separate entrances.",
        "The five-year-old's drawing was pinned to the noticeboard.",
        "The passersby's account differed from the driver's.",
      ], "The pilots luggage was weighed at check-in.", 1, "The pilots' luggage was weighed at check-in.", "Pilots is a regular plural ending in s, so put the apostrophe after s."),
      question("nouns-possessive-nouns-l3-r7", [
        "The first day's schedule includes a guided tour.",
        "The sisters-in-law's reunion is planned for August.",
        "The Smiths' and Browns' gardens are open on different weekends.",
        "We have three weeks' time to prepare the exhibition.",
      ], "The committee members names were printed incorrectly.", 2, "The committee members' names were printed incorrectly.", "Members is a regular plural ending in s, so add an apostrophe after the s."),
      question("nouns-possessive-nouns-l3-r8", [
        "The head teacher's office is beside the library.",
        "My friends' tickets were sent to their home address.",
        "The two children's parents are waiting outside.",
        "The editor-in-chief's letter arrived this morning.",
      ], "The actors entrance was beside the loading bay.", 3, "The actors' entrance was beside the loading bay.", "Actors is a regular plural ending in s, so put the apostrophe after s."),
      question("nouns-possessive-nouns-l3-r9", [
        "The company's annual report was released in April.",
        "The three months' delay affected the whole project.",
        "Ella and Noah's presentation is scheduled for Friday.",
        "The mothers-in-law's advice was useful to the new couple.",
      ], "The applicants signatures were missing from the final page.", 4, "The applicants' signatures were missing from the final page.", "Applicants is a regular plural ending in s, so add an apostrophe after the final s."),
      question("nouns-possessive-nouns-l3-r10", [
        "The children's and teachers' entrances are on opposite sides of the building.",
        "The six weeks' training prepared her for the new role.",
        "The secretary-general's office is on the top floor.",
        "My neighbour's two dogs often play in the garden.",
      ], "The scientists laboratory was locked overnight.", 0, "The scientists' laboratory was locked overnight.", "Scientists is a regular plural ending in s, so the apostrophe follows the s."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Distinguish joint and separate possession and handle possessive forms in complex phrases.",
    items: [
      question("nouns-possessive-nouns-l4-r1", [
        "The two researchers' findings were published in separate journals.",
        "A week's delay would give the team time to check the data.",
        "The girls' and boys' changing rooms are on different floors.",
        "The company's new policy was explained to all employees.",
      ], "The trainees passports were checked at the gate.", 1, "The trainees' passports were checked at the gate.", "Trainees is a regular plural ending in s, so place the apostrophe after s."),
      question("nouns-possessive-nouns-l4-r2", [
        "Lena and Omar's shared office has two desks and one meeting table.",
        "Lena's and Omar's offices are in different buildings.",
        "The editor-in-chief's notes were circulated after the meeting.",
        "The two weeks' notice period begins when the form is received.",
      ], "The architects plans were sent back for revision.", 2, "The architects' plans were sent back for revision.", "Architects is a regular plural ending in s, so put the apostrophe after the final s."),
      question("nouns-possessive-nouns-l4-r3", [
        "The children's room and the adults' lounge are on separate floors.",
        "The actress's dressing room was checked before the performance.",
        "The three-month extension was approved by the committee.",
        "My parents' advice helped me make the final decision.",
      ], "The visitors badges should be returned before leaving.", 3, "The visitors' badges should be returned before leaving.", "Visitors is a regular plural ending in s, so add an apostrophe after s."),
      question("nouns-possessive-nouns-l4-r4", [
        "The two companies' merger was completed in June.",
        "The witness's account was consistent with the security footage.",
        "My cousins' and grandparents' photographs were displayed together.",
        "The editor-in-chief's approval is needed before publication.",
      ], "The applicants email addresses were verified.", 4, "The applicants' email addresses were verified.", "Applicants is a regular plural ending in s, so place the apostrophe after s."),
      question("nouns-possessive-nouns-l4-r5", [
        "The men's and women's teams will use separate changing areas.",
        "Ruth and Daniel's house was damaged in the storm.",
        "The passerby's account was included in the investigation.",
        "The three-week course begins after the holiday.",
      ], "The musicians instruments were packed carefully.", 0, "The musicians' instruments were packed carefully.", "Musicians is a regular plural ending in s, so the apostrophe follows the s."),
      question("nouns-possessive-nouns-l4-r6", [
        "The principal's and deputy's offices are at opposite ends of the hall.",
        "The committee's recommendation was sent to the board.",
        "The two sisters-in-law's children attend the same school.",
        "This month's figures are higher than last month's.",
      ], "The employees lockers were repainted in June.", 1, "The employees' lockers were repainted in June.", "Employees is a regular plural ending in s, so put the apostrophe after the final s."),
      question("nouns-possessive-nouns-l4-r7", [
        "The actors' and director's comments were included in the review.",
        "The women's clothing section is beside the shoe department.",
        "The Smiths' holiday photographs were shared with their neighbours.",
        "The two-day workshop covers interview techniques.",
      ], "The librarians desks were moved upstairs.", 2, "The librarians' desks were moved upstairs.", "Librarians is a regular plural ending in s, so add an apostrophe after s."),
      question("nouns-possessive-nouns-l4-r8", [
        "The commander-in-chief's decision was questioned by the staff.",
        "The children's and adults' tickets are sold at different counters.",
        "My sister's colleague's office is next to the lift.",
        "The last two weeks' reports are ready for review.",
      ], "The visitors luggage was stored in a secure room.", 3, "The visitors' luggage was stored in a secure room.", "Visitors is a regular plural ending in s, so place the apostrophe after the final s."),
      question("nouns-possessive-nouns-l4-r9", [
        "The two doctors' recommendations were different.",
        "Harper and Jules's shared studio is above the café.",
        "Harper's and Jules's studios are in separate buildings.",
        "The four-day training helped the new staff prepare.",
      ], "The engineers calculations were checked twice.", 4, "The engineers' calculations were checked twice.", "Engineers is a regular plural ending in s, so the apostrophe follows the s."),
      question("nouns-possessive-nouns-l4-r10", [
        "The players' changing rooms were renovated during the summer.",
        "The children's books and the teachers' guides are in separate cupboards.",
        "The business's annual accounts were approved last week.",
        "My sister-in-law's invitation arrived by post.",
      ], "The customers receipts were printed in duplicate.", 0, "The customers' receipts were printed in duplicate.", "Customers is a regular plural ending in s, so add the apostrophe after s."),
    ],
  },
];
