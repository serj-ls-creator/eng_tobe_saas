import type { MistakeLevel } from "@/data/grammar/types";

export const adverbsOfFrequencyLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Put frequency adverbs before main verbs and after am, is, are, was, or were.",
    items: [
      {
        id: "adverbs-adverbs-of-frequency-l1-r1",
        options: [
          { text: "She always checks her homework before dinner.", incorrect: false },
          { text: "We usually eat breakfast at seven.", incorrect: false },
          { text: "He is often tired after football practice.", incorrect: false },
          { text: "Tom goes always to school by train.", incorrect: true, correction: "Tom always goes to school by train.", explanation: "Put a frequency adverb before a main verb like goes." },
          { text: "They rarely watch television in the morning.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l1-r2",
        options: [
          { text: "My brother often is late for the morning bus.", incorrect: true, correction: "My brother is often late for the morning bus.", explanation: "With the verb be (is), put the frequency adverb after the verb." },
          { text: "I sometimes take the ferry to work.", incorrect: false },
          { text: "She never drinks coffee after six o'clock.", incorrect: false },
          { text: "The library is usually quiet before noon.", incorrect: false },
          { text: "We often visit our grandparents on Sundays.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l1-r3",
        options: [
          { text: "Mia always smiles when she greets customers.", incorrect: false },
          { text: "The streets are never empty at lunchtime.", incorrect: false },
          { text: "He reads often a book before going to sleep.", incorrect: true, correction: "He often reads a book before going to sleep.", explanation: "Put often before the main verb reads." },
          { text: "I am rarely nervous before a short quiz.", incorrect: false },
          { text: "They normally walk through the park.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l1-r4",
        options: [
          { text: "Our teacher always is patient with new students.", incorrect: true, correction: "Our teacher is always patient with new students.", explanation: "With is, place always after the verb: is always." },
          { text: "We seldom eat fast food during the week.", incorrect: false },
          { text: "She usually wears a warm scarf in January.", incorrect: false },
          { text: "The museum is sometimes crowded on rainy days.", incorrect: false },
          { text: "He frequently checks his email in the afternoon.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l1-r5",
        options: [
          { text: "I never forget to lock the front door.", incorrect: false },
          { text: "They are always polite to the neighbours.", incorrect: false },
          { text: "She usually buys fresh bread at the corner shop.", incorrect: false },
          { text: "The train is rarely delayed in summer.", incorrect: false },
          { text: "We cook usually dinner together on Fridays.", incorrect: true, correction: "We usually cook dinner together on Fridays.", explanation: "Place usually before the main verb cook." },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l1-r6",
        options: [
          { text: "He always brings a notebook to class.", incorrect: false },
          { text: "The soup usually is very hot at this café.", incorrect: true, correction: "The soup is usually very hot at this café.", explanation: "Put usually after the verb is." },
          { text: "I rarely see foxes near the river.", incorrect: false },
          { text: "They often play chess after work.", incorrect: false },
          { text: "You are always welcome at our house.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l1-r7",
        options: [
          { text: "She arrives never late for an interview.", incorrect: true, correction: "She never arrives late for an interview.", explanation: "Put never before the main verb arrives." },
          { text: "We are usually ready by eight o'clock.", incorrect: false },
          { text: "He sometimes cycles to the office.", incorrect: false },
          { text: "The park is often busy on sunny weekends.", incorrect: false },
          { text: "My sister always listens to music while studying.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l1-r8",
        options: [
          { text: "They are seldom at home on Saturday evenings.", incorrect: false },
          { text: "I usually drink green tea in the morning.", incorrect: false },
          { text: "She often helps her younger brother with maths.", incorrect: false },
          { text: "The bakeries in town never are closed on Mondays.", incorrect: true, correction: "The bakeries in town are never closed on Mondays.", explanation: "Put never after the verb are." },
          { text: "He normally finishes work at five.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l1-r9",
        options: [
          { text: "We are always happy to help new colleagues.", incorrect: false },
          { text: "He takes rarely the motorway in heavy fog.", incorrect: true, correction: "He rarely takes the motorway in heavy fog.", explanation: "Put rarely before the main verb takes." },
          { text: "She frequently travels to Lyon for meetings.", incorrect: false },
          { text: "The classrooms are usually clean and bright.", incorrect: false },
          { text: "I sometimes forget where I put my keys.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l1-r10",
        options: [
          { text: "Our dog is always excited when guests arrive.", incorrect: false },
          { text: "She usually walks along the canal after lunch.", incorrect: false },
          { text: "They never miss the Sunday market.", incorrect: false },
          { text: "The weather rarely is warm here in March.", incorrect: true, correction: "The weather is rarely warm here in March.", explanation: "Place rarely after the verb is." },
          { text: "I often write notes in the margin of my book.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Place frequency adverbs after the first helper verb, in questions, and without double negatives.",
    items: [
      {
        id: "adverbs-adverbs-of-frequency-l2-r1",
        options: [
          { text: "We have never seen such heavy snow in April.", incorrect: false },
          { text: "You can usually park behind the community centre.", incorrect: false },
          { text: "Do you usually cook dinner at home?", incorrect: false },
          { text: "They never don't eat meat on weekdays.", incorrect: true, correction: "They never eat meat on weekdays.", explanation: "Never already has a negative meaning, so do not add don't." },
          { text: "Is he often late for the morning meeting?", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l2-r2",
        options: [
          { text: "She has always wanted to visit Lisbon.", incorrect: false },
          { text: "You usually can find fresh figs at this stall.", incorrect: true, correction: "You can usually find fresh figs at this stall.", explanation: "Put the frequency adverb after the modal verb can." },
          { text: "Does your brother often play tennis at the club?", incorrect: false },
          { text: "I have rarely heard such a quiet audience.", incorrect: false },
          { text: "He does not usually work on Saturdays.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l2-r3",
        options: [
          { text: "How often do they travel to the coast?", incorrect: false },
          { text: "We should always check the weather before hiking.", incorrect: false },
          { text: "She doesn't never forget a student's name.", incorrect: true, correction: "She never forgets a student's name.", explanation: "Do not combine never with another negative like doesn't." },
          { text: "Are you always this calm before an exam?", incorrect: false },
          { text: "He has sometimes worked from the library.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l2-r4",
        options: [
          { text: "Do usually you take the express train to work?", incorrect: true, correction: "Do you usually take the express train to work?", explanation: "In a question, put the frequency adverb after the subject (you)." },
          { text: "I can never remember my old locker number.", incorrect: false },
          { text: "They have often visited the botanical garden.", incorrect: false },
          { text: "She does not often complain about the noise.", incorrect: false },
          { text: "We will always remember our first trip abroad.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l2-r5",
        options: [
          { text: "He is not usually grumpy in the morning.", incorrect: false },
          { text: "They can rarely finish the puzzle without a hint.", incorrect: false },
          { text: "Have you always lived in this neighbourhood?", incorrect: false },
          { text: "She rarely doesn't answer her phone during lunch.", incorrect: true, correction: "She rarely answers her phone during lunch.", explanation: "Rarely is already negative in meaning, so do not add doesn't." },
          { text: "We must always wear helmets on the bike path.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l2-r6",
        options: [
          { text: "Does she always bring her own reusable cup?", incorrect: false },
          { text: "They have never travelled by overnight ferry.", incorrect: false },
          { text: "We always must lock the studio before leaving.", incorrect: true, correction: "We must always lock the studio before leaving.", explanation: "Place always after the modal verb must." },
          { text: "I do not usually drink tea with sugar.", incorrect: false },
          { text: "Can you normally hear the bells from your flat?", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l2-r7",
        options: [
          { text: "Is always the bakery open at seven o'clock?", incorrect: true, correction: "Is the bakery always open at seven o'clock?", explanation: "In a question, put always after the subject (the bakery)." },
          { text: "She has seldom missed a rehearsal this year.", incorrect: false },
          { text: "You should never leave a candle burning unattended.", incorrect: false },
          { text: "He does not often take taxis in the city.", incorrect: false },
          { text: "We have usually met at the café near the station.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l2-r8",
        options: [
          { text: "How often does the ferry cross the bay?", incorrect: false },
          { text: "I have never tasted homemade fig jam before.", incorrect: false },
          { text: "He hardly ever doesn't arrive before eight.", incorrect: true, correction: "He hardly ever arrives before eight.", explanation: "Hardly ever is already negative in meaning; do not add doesn't." },
          { text: "Will you always keep this spare key in the drawer?", incorrect: false },
          { text: "They are not often away during the summer.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l2-r9",
        options: [
          { text: "She can always ask her mentor for feedback.", incorrect: false },
          { text: "We never have seen a shooting star from this hill.", incorrect: true, correction: "We have never seen a shooting star from this hill.", explanation: "Put never after the helper verb have." },
          { text: "Do they frequently organise workshops for beginners?", incorrect: false },
          { text: "He has rarely spoken about his childhood.", incorrect: false },
          { text: "You do not usually need a reservation on Tuesdays.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l2-r10",
        options: [
          { text: "Have they always worked in the same building?", incorrect: false },
          { text: "I will never forget the view from the lighthouse.", incorrect: false },
          { text: "She doesn't seldom visit the downtown library.", incorrect: true, correction: "She seldom visits the downtown library.", explanation: "Seldom already means not often, so do not use doesn't with it." },
          { text: "Are the trains usually on time during winter?", incorrect: false },
          { text: "We can sometimes see deer near the forest edge.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Use frequency expressions and adverbs accurately with compound verbs and longer sentences.",
    items: [
      {
        id: "adverbs-adverbs-of-frequency-l3-r1",
        options: [
          { text: "We hold a short team meeting every Monday morning.", incorrect: false },
          { text: "Once a month, I call my grandparents to catch up.", incorrect: false },
          { text: "Sometimes I take the scenic coastal bus instead of the train.", incorrect: false },
          { text: "She every day practises the cello for at least an hour.", incorrect: true, correction: "She practises the cello for at least an hour every day.", explanation: "Place multi-word frequency expressions like every day at the end (or beginning) of the sentence, not between subject and verb." },
          { text: "Although he has been busy, he still visits us from time to time.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l3-r2",
        options: [
          { text: "The museum has always been free for students on Wednesdays.", incorrect: false },
          { text: "They travel to the northern islands twice a year.", incorrect: false },
          { text: "We usually have been given clear instructions before each lab.", incorrect: true, correction: "We have usually been given clear instructions before each lab.", explanation: "With multiple auxiliaries (have been), put the frequency adverb after the first auxiliary (have)." },
          { text: "From time to time, the ferry schedule changes due to high tides.", incorrect: false },
          { text: "Because she rarely misses a deadline, clients trust her work.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l3-r3",
        options: [
          { text: "He checks the backup server three times a week.", incorrect: false },
          { text: "You should always have been saving a copy on the external drive.", incorrect: false },
          { text: "Even when the weather is mild, she hardly ever goes out without a coat.", incorrect: false },
          { text: "They twice a month donate fresh vegetables to the shelter.", incorrect: true, correction: "They donate fresh vegetables to the shelter twice a month.", explanation: "Put frequency phrases like twice a month at the end or beginning, not between subject and verb." },
          { text: "I walk to the harbour sometimes when I want to clear my head.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l3-r4",
        options: [
          { text: "The express train has never been delayed by more than five minutes.", incorrect: false },
          { text: "We every summer rent a small wooden cabin near the lake.", incorrect: true, correction: "We rent a small wooden cabin near the lake every summer.", explanation: "Place every summer at the end or beginning of the sentence." },
          { text: "She is frequently asked to translate technical manuals.", incorrect: false },
          { text: "As a rule, the archives are closed on public holidays.", incorrect: false },
          { text: "Although we seldom eat out, we tried the new bistro last night.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l3-r5",
        options: [
          { text: "Our neighbours water our plants whenever we are away.", incorrect: false },
          { text: "He has been always telling the same story at family dinners.", incorrect: true, correction: "He has always been telling the same story at family dinners.", explanation: "Place always after the first auxiliary verb (has), not after been." },
          { text: "Once in a while, we take a picnic up to the ridge.", incorrect: false },
          { text: "The regional bus runs every twenty minutes until midnight.", incorrect: false },
          { text: "She rarely forgets to back up her photography files.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l3-r6",
        options: [
          { text: "They have often been invited to speak at the design conference.", incorrect: false },
          { text: "Every other Friday, the bookshop hosts an evening reading.", incorrect: false },
          { text: "We from time to time meet at the bakery across from work.", incorrect: true, correction: "We meet at the bakery across from work from time to time.", explanation: "Do not put from time to time between the subject and main verb; put it at the end or beginning." },
          { text: "I can never remember whether the gallery closes at five or six.", incorrect: false },
          { text: "Even during peak season, this quiet cove is seldom crowded.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l3-r7",
        options: [
          { text: "She will probably always remember her first solo concert.", incorrect: false },
          { text: "The safety alarms are tested once a month without fail.", incorrect: false },
          { text: "He can usually be found in the workshop after four o'clock.", incorrect: false },
          { text: "I don't hardly ever buy bottled water when I have my flask.", incorrect: true, correction: "I hardly ever buy bottled water when I have my flask.", explanation: "Hardly ever is already negative in meaning, so do not use don't before it." },
          { text: "Sometimes the coastal fog lingers until late morning.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l3-r8",
        options: [
          { text: "We have been rarely told about schedule changes in advance.", incorrect: true, correction: "We have rarely been told about schedule changes in advance.", explanation: "Put rarely after the first auxiliary verb (have), before been." },
          { text: "Every morning, the baker opens the shutters at six sharp.", incorrect: false },
          { text: "He is normally very careful when handling fragile glassware.", incorrect: false },
          { text: "They visit the maritime museum two or three times a year.", incorrect: false },
          { text: "Although she is busy, she still calls her sister every Sunday.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l3-r9",
        options: [
          { text: "The committee meets every quarter to review scholarship applications.", incorrect: false },
          { text: "I have always found her advice practical and encouraging.", incorrect: false },
          { text: "She every weekend rides her bicycle along the river trail.", incorrect: true, correction: "She rides her bicycle along the river trail every weekend.", explanation: "Place every weekend at the end or beginning of the sentence, not before the verb." },
          { text: "You will rarely see eagles flying so close to the harbour.", incorrect: false },
          { text: "From time to time, our team works from the downtown studio.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l3-r10",
        options: [
          { text: "He has never been afraid of asking difficult questions.", incorrect: false },
          { text: "We should always have been checking the oil level before long trips.", incorrect: false },
          { text: "The ferry is normally cancelled only during severe winter gales.", incorrect: false },
          { text: "She has never not missed a single training session this season.", incorrect: true, correction: "She has never missed a single training session this season.", explanation: "Do not combine never with not in the same clause." },
          { text: "Twice a week, the volunteers deliver groceries to elderly residents.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle errors with negative inversion, ever vs. never, and complex clauses.",
    items: [
      {
        id: "adverbs-adverbs-of-frequency-l4-r1",
        options: [
          { text: "Never have I seen the coastal road so empty at midday.", incorrect: false },
          { text: "Seldom does the committee approve an unbudgeted request.", incorrect: false },
          { text: "Rarely I have heard an acoustic guitar played with such precision.", incorrect: true, correction: "Rarely have I heard an acoustic guitar played with such precision.", explanation: "When a negative or restrictive frequency adverb (Rarely) starts a sentence, invert the auxiliary and subject (have I)." },
          { text: "This is by far the most thoughtful essay she has ever submitted.", incorrect: false },
          { text: "Even under heavy pressure, he has rarely lost his composure.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l4-r2",
        options: [
          { text: "Hardly ever do we get a chance to see all the archival maps together.", incorrect: false },
          { text: "Have you ever wondered why the clock tower chimes twice?", incorrect: false },
          { text: "Never she has agreed to sign a contract without reading every clause.", incorrect: true, correction: "Never has she agreed to sign a contract without reading every clause.", explanation: "Place the auxiliary verb (has) before the subject (she) after initial Never." },
          { text: "Although the ferry is usually punctual, winter fog occasionally delays it.", incorrect: false },
          { text: "Seldom have the judges reached a unanimous verdict so quickly.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l4-r3",
        options: [
          { text: "It is the most reliable camera I have never owned.", incorrect: true, correction: "It is the most reliable camera I have ever owned.", explanation: "Use ever, not never, in a superlative clause such as the most reliable camera I have ever owned." },
          { text: "Rarely do migrating birds stop in this valley during October.", incorrect: false },
          { text: "We have almost always relied on local suppliers for fresh timber.", incorrect: false },
          { text: "Not once did the speaker hesitate during the two-hour lecture.", incorrect: false },
          { text: "She is hardly ever late, even when the regional trains are disrupted.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l4-r4",
        options: [
          { text: "Seldom had the crew encountered such calm seas in mid-November.", incorrect: false },
          { text: "No sooner had we sat down than the rain began to pour.", incorrect: false },
          { text: "Hardly ever the museum lends its sixteenth-century globes to other cities.", incorrect: true, correction: "Hardly ever does the museum lend its sixteenth-century globes to other cities.", explanation: "After initial Hardly ever, invert with do/does before the subject: does the museum lend." },
          { text: "If you are ever in Vienna, be sure to visit the botanical conservatory.", incorrect: false },
          { text: "The orchestra has consistently delivered strong performances all season.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l4-r5",
        options: [
          { text: "Never before have so many volunteers joined the coastal clean-up.", incorrect: false },
          { text: "Nothing ever seems to rattle our lead engineer during an audit.", incorrect: false },
          { text: "Seldom have I tasted olive oil as fresh as this harvest.", incorrect: false },
          { text: "Rarely does a first-time applicant receive full funding on the first try.", incorrect: false },
          { text: "Never did she not check the safety valves before starting the pump.", incorrect: true, correction: "Never did she fail to check the safety valves before starting the pump.", explanation: "Avoid the double negative Never ... not; rephrase positively after Never." },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l4-r6",
        options: [
          { text: "Have they ever considered moving the workshop closer to the port?", incorrect: false },
          { text: "Always don't forget to back up the database before an update.", incorrect: true, correction: "Never forget to back up the database before an update.", explanation: "Do not put always before don't in a negative imperative; use Never or Don't ever." },
          { text: "Seldom is a manuscript of this age preserved in such clean condition.", incorrect: false },
          { text: "She has been known to revise a single chapter five or six times.", incorrect: false },
          { text: "Rarely have we seen such enthusiastic participation from first-year students.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l4-r7",
        options: [
          { text: "That was without doubt the longest hike we had never attempted.", incorrect: true, correction: "That was without doubt the longest hike we had ever attempted.", explanation: "Use ever, not never, after a superlative (the longest hike we had ever attempted)." },
          { text: "Never have the two departments collaborated more smoothly than this year.", incorrect: false },
          { text: "Hardly ever does a winter storm reach this sheltered southern bay.", incorrect: false },
          { text: "He is almost always the first person to arrive at the studio.", incorrect: false },
          { text: "Not once have they missed a quarterly safety inspection.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l4-r8",
        options: [
          { text: "Seldom do you find a pocket dictionary with such clear examples.", incorrect: false },
          { text: "Nobody has ever questioned her dedication to the archive.", incorrect: false },
          { text: "Rarely we are given enough time to test every edge case.", incorrect: true, correction: "Rarely are we given enough time to test every edge case.", explanation: "Invert are and we after initial Rarely: Rarely are we given." },
          { text: "Whether she works from home or the office, she always starts at eight.", incorrect: false },
          { text: "Never had the town hall been filled to capacity so early.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l4-r9",
        options: [
          { text: "Hardly ever have the ferries been suspended for three consecutive days.", incorrect: false },
          { text: "If anyone ever asks about the old bridge, show them this photograph.", incorrect: false },
          { text: "Never before I had realised how quiet the city becomes at dawn.", incorrect: true, correction: "Never before had I realised how quiet the city becomes at dawn.", explanation: "After Never before, invert the auxiliary had and the subject I." },
          { text: "He has seldom been spotted without a sketchbook in his coat pocket.", incorrect: false },
          { text: "From time to time, the curator rotates the prints in the east wing.", incorrect: false },
        ],
      },
      {
        id: "adverbs-adverbs-of-frequency-l4-r10",
        options: [
          { text: "Seldom have the regional forecasts been so accurate weeks in advance.", incorrect: false },
          { text: "She is one of the most patient mentors I have ever worked with.", incorrect: false },
          { text: "Not once he offered a clear explanation for the missing figures.", incorrect: true, correction: "Not once did he offer a clear explanation for the missing figures.", explanation: "Invert with did after initial Not once: Not once did he offer." },
          { text: "They almost never travel during the August holiday rush.", incorrect: false },
          { text: "Never will we forget the kindness shown by the village hosts.", incorrect: false },
        ],
      },
    ],
  },
];
