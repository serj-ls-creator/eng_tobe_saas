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

export const zeroConditionalMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Use the present simple in both clauses for simple facts and regular results.",
    items: [
      question("conditionals-zero-conditional-l1-r1", [
        "If you leave bread uncovered, it dries out.",
        "When our dog hears the doorbell, he runs to the hall.",
        "If I drink coffee after dinner, I sleep badly.",
        "When the printer runs out of paper, it shows a warning.",
        "If water reach 100°C, it boils."
      ], 4, "If water reaches 100°C, it boils.", "Water is singular, so the present simple verb in the if-clause takes -s: reaches."),
      question("conditionals-zero-conditional-l1-r2", [
        "If I skip breakfast, I feel hungry by midmorning.",
        "If you mix flour with water, it forms a paste.",
        "If you freezes water, it turns to ice.",
        "If the thermostat reaches its set temperature, the heater switches off.",
        "When someone opens the greenhouse door, warm air escapes."
      ], 2, "If you freeze water, it turns to ice.", "Use the base form freeze with the subject you."),
      question("conditionals-zero-conditional-l1-r3", [
        "If people eats too quickly, they often feel uncomfortable.",
        "When the school bell rings, the pupils go to class.",
        "If you leave a window open, cold air enters the room.",
        "When a candle burns, it gives off heat and light.",
        "If metal gets wet, it sometimes rusts."
      ], 0, "If people eat too quickly, they often feel uncomfortable.", "Use the base form eat with the plural subject people."),
      question("conditionals-zero-conditional-l1-r4", [
        "When the sun sets, the temperature often falls.",
        "If you add lemon to tea, it tastes sharper.",
        "If I walk to school, I arrive before the first lesson.",
        "When metal gets hot, it expand.",
        "If a phone battery is empty, the screen stays dark."
      ], 3, "When metal gets hot, it expands.", "Metal is singular, so the present simple verb in the result clause takes -s: expands."),
      question("conditionals-zero-conditional-l1-r5", [
        "When you press the green button, the lift doors open.",
        "If a plant don't get light, it grows poorly.",
        "When my sister feels cold, she puts on a jumper.",
        "If you stir sugar into warm water, it dissolves.",
        "If the road is wet, car tyres make less noise."
      ], 1, "If a plant does not get light, it grows poorly.", "A singular subject needs does not, followed by the base verb get."),
      question("conditionals-zero-conditional-l1-r6", [
        "When I exercise in the morning, I feel more awake.",
        "If ice melts, it becomes liquid water.",
        "If babies are hungry, they cries.",
        "If you turn the key, the engine starts.",
        "When clouds cover the sun, the garden gets less light."
      ], 2, "If babies are hungry, they cry.", "Use the base form cry with the plural subject they."),
      question("conditionals-zero-conditional-l1-r7", [
        "When our cat hears a can open, she comes into the kitchen.",
        "If a magnet is near iron, it attracts it.",
        "When the kettle boils, it switches itself off.",
        "If the sun shines through glass, the room warms up.",
        "If you mix red and blue, you gets purple."
      ], 4, "If you mix red and blue, you get purple.", "Use the base form get with the subject you."),
      question("conditionals-zero-conditional-l1-r8", [
        "If a child feels tired, they often become quiet.",
        "When the sun set, the sky gets darker.",
        "If the printer has no ink, it leaves blank spaces on the page.",
        "If the air gets very dry, wooden furniture sometimes cracks.",
        "When you heat butter, it melts."
      ], 1, "When the sun sets, the sky gets darker.", "The subject the sun is singular, so use sets in the present simple."),
      question("conditionals-zero-conditional-l1-r9", [
        "If ice is warm, it melt.",
        "When you add yeast to warm water, it becomes active.",
        "If water freezes, it expands.",
        "When the lights go out, the emergency sign glows.",
        "If my brother misses breakfast, he gets hungry before lunch."
      ], 0, "If ice is warm, it melts.", "Ice is singular, so the present simple verb in the result clause takes -s: melts."),
      question("conditionals-zero-conditional-l1-r10", [
        "If you leave fruit in the sun, it spoils quickly.",
        "When a magnet moves, it can produce an electric current.",
        "If the road freezes overnight, drivers slow down.",
        "If a battery runs out, the remote stop working.",
        "When a dog feels threatened, it may growl."
      ], 3, "If a battery runs out, the remote stops working.", "The remote is singular, so use stops in the present simple result clause."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Check negatives, third-person verb forms, and the usual zero conditional pattern in everyday situations.",
    items: [
      question("conditionals-zero-conditional-l2-r1", [
        "When the traffic is heavy, buses arrive later.",
        "When I read before bed, I fall asleep more easily.",
        "If the lid is loose, steam escapes from the pot.",
        "If the road is icy, cars moves slowly.",
        "If you water these flowers, they stay healthy."
      ], 3, "If the road is icy, cars move slowly.", "Use the base form move with the plural subject cars."),
      question("conditionals-zero-conditional-l2-r2", [
        "If my brother don't sleep well, he feels tired the next day.",
        "If children get enough sleep, they usually concentrate better.",
        "When you leave metal outside, it can rust.",
        "If I forget my password, the website sends a reset link.",
        "When the oven reaches the right temperature, the light goes out."
      ], 0, "If my brother does not sleep well, he feels tired the next day.", "Use does not with the singular subject my brother, followed by the base verb sleep."),
      question("conditionals-zero-conditional-l2-r3", [
        "When the battery is low, the camera shows a warning.",
        "If birds cannot find food, they move to another area.",
        "If the kettle is empty, it don't boil.",
        "When salt dissolves in water, it spreads through the liquid.",
        "If you leave a towel in the sun, it dries faster."
      ], 2, "If the kettle is empty, it does not boil.", "Use does not with the singular subject it, followed by the base verb boil."),
      question("conditionals-zero-conditional-l2-r4", [
        "When I feel nervous, I take a few slow breaths.",
        "If you store bread in a dry place, it lasts longer.",
        "When the number is even, it divides by two without a remainder.",
        "If a customer enters the shop, the bell makes a sound.",
        "If the room is cold, the heater turn on automatically."
      ], 4, "If the room is cold, the heater turns on automatically.", "The heater is singular, so the present simple result verb takes -s: turns."),
      question("conditionals-zero-conditional-l2-r5", [
        "If the shop closes at six, the staff clean the counters afterwards.",
        "When I feel stressed, I goes for a walk.",
        "When the river rises, the path near the bridge floods.",
        "If a recipe contains too much salt, the food tastes harsh.",
        "Whenever the classroom gets warm, someone opens a window."
      ], 1, "When I feel stressed, I go for a walk.", "Use the base form go with the subject I."),
      question("conditionals-zero-conditional-l2-r6", [
        "When the alarm rings, the emergency exit lights flashes.",
        "If a shop accepts returns, it gives customers a receipt.",
        "If the temperature drops below zero, puddles freeze.",
        "If a person exercises regularly, they feel stronger.",
        "When you touch a hot pan, you burn your hand."
      ], 0, "When the alarm rings, the emergency exit lights flash.", "Lights is plural, so use the base form flash in the present simple."),
      question("conditionals-zero-conditional-l2-r7", [
        "When the clouds clear, the stars become easier to see.",
        "Whenever the teacher asks a question, the class listens.",
        "If the soil stays dry, the seeds do not grow.",
        "If a screen gets too bright, it can strain your eyes.",
        "If you will add salt to ice, it lowers its freezing point."
      ], 4, "If you add salt to ice, it lowers its freezing point.", "Use the present simple in the if-clause for a general fact, not will."),
      question("conditionals-zero-conditional-l2-r8", [
        "If a shop sells fresh bread, customers often visit early.",
        "When the internet connection drops, this app saves a local copy.",
        "Plants grow poorly, if they do not get enough light.",
        "When the sun goes down, the air cools.",
        "If I leave my keys at home, I cannot open the front door."
      ], 2, "Plants grow poorly if they do not get enough light.", "Do not use a comma before an if-clause that follows the main clause."),
      question("conditionals-zero-conditional-l2-r9", [
        "If you put a glass in the freezer, the water inside expands.",
        "If the weather is clear, we can see the hills from here.",
        "When you press the reset button, the device restarts.",
        "Whenever I listen to this song, I remembers my first concert.",
        "When my cousins visit, we play board games."
      ], 3, "Whenever I listen to this song, I remember my first concert.", "Use the base form remember with the subject I."),
      question("conditionals-zero-conditional-l2-r10", [
        "When a key does not fit the lock, it does not turn.",
        "If the printer run out of paper, it displays an alert.",
        "Whenever we walk through the forest, we hear birds singing.",
        "If you turn off the tap, the water stops flowing.",
        "If a driver feels tired, they take a break."
      ], 1, "If the printer runs out of paper, it displays an alert.", "The printer is singular, so use runs in the present simple condition clause."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Find errors in negative clauses, longer sentences, repeated routines and practical instructions.",
    items: [
      question("conditionals-zero-conditional-l3-r1", [
        "When the museum is quiet, visitors can hear the old clock ticking.",
        "If a sensor detects smoke, it sends a signal to the control panel.",
        "If an engine overheats, it usually stop without coolant.",
        "Whenever my neighbour bakes bread, the whole hallway smells wonderful.",
        "If the path becomes muddy, hikers choose the paved route."
      ], 2, "If an engine overheats, it usually stops without coolant.", "The singular subject it takes -s in the present simple: stops."),
      question("conditionals-zero-conditional-l3-r2", [
        "If the train arrives early, passengers wait behind the yellow line.",
        "If the printer detects a jam, it pauses the job.",
        "When I listen to a podcast, I often take notes.",
        "When the temperature drops below zero, water freezes.",
        "If you don't water this fern, it die within a week."
      ], 4, "If you don't water this fern, it dies within a week.", "The subject it is singular, so use dies in the present simple result clause."),
      question("conditionals-zero-conditional-l3-r3", [
        "A book dries out if someone leaves it beside a radiator.",
        "If I am under pressure, I works faster.",
        "If the library closes early, students study at home.",
        "When the glass is too hot, it can crack.",
        "Whenever the goalkeeper catches the ball, the defenders move forward."
      ], 1, "If I am under pressure, I work faster.", "Use the base form work with the subject I."),
      question("conditionals-zero-conditional-l3-r4", [
        "When the temperature drops below zero, water freeze.",
        "If a cyclist wears bright colours, drivers see them more easily.",
        "If the river floods, the town closes the lower footbridge.",
        "If the label is missing, the warehouse team checks the order number.",
        "Whenever my uncle visits, he brings a new puzzle."
      ], 0, "When the temperature drops below zero, water freezes.", "Water is singular, so the present simple verb takes -s: freezes."),
      question("conditionals-zero-conditional-l3-r5", [
        "When a signal is weak, the receiver loses its connection.",
        "If a password contains spaces, this form rejects it.",
        "Whenever we cook lentils, we add a little cumin.",
        "When the water filter becomes blocked, it do not remove all impurities.",
        "If a child feels unwell, the school contacts their family."
      ], 3, "When the water filter becomes blocked, it does not remove all impurities.", "Use does not with the singular subject it, followed by the base verb remove."),
      question("conditionals-zero-conditional-l3-r6", [
        "If the lift is full, it does not stop on another floor.",
        "Whenever the baby wakes, her father checks the room temperature.",
        "If you press the help icon, the guide opens in a new window.",
        "When the rain stops, the garden smells fresh.",
        "If I skip lunch, I do not concentrates well in the afternoon."
      ], 4, "If I skip lunch, I do not concentrate well in the afternoon.", "Use the base form concentrate after do not."),
      question("conditionals-zero-conditional-l3-r7", [
        "The courier leaves a parcel at reception when nobody is home.",
        "When the lab door is locked, visitors cannot enters.",
        "If you do not label the jars, you mix up the spices.",
        "Whenever the safety light turns red, the machine stops.",
        "If the battery is completely empty, the indicator does not light up."
      ], 1, "When the lab door is locked, visitors cannot enter.", "Use the base form enter after the modal verb cannot."),
      question("conditionals-zero-conditional-l3-r8", [
        "If people do not replace the filter, the air becomes dusty.",
        "If the archive stays cool, old photographs last longer.",
        "If you not save the file, you lose your changes.",
        "When the wind blows from the east, the bay becomes rough.",
        "Whenever I take this route, I pass the old theatre."
      ], 2, "If you do not save the file, you lose your changes.", "Use do not to form the negative with the subject you."),
      question("conditionals-zero-conditional-l3-r9", [
        "When my cat is nervous, she hide under a chair.",
        "If a battery gets too hot, the device switches itself off.",
        "If the floor is wet, people walk more carefully.",
        "When a recipe needs more flavour, the cook adds fresh herbs.",
        "Whenever I feel cold, I make a cup of tea."
      ], 0, "When my cat is nervous, she hides under a chair.", "Use the third-person singular form hides with she."),
      question("conditionals-zero-conditional-l3-r10", [
        "When a visitor arrives, the receptionist asks them to sign in.",
        "If the printer is out of paper, it waits for a refill.",
        "Whenever the children finish dinner early, they help clear the table.",
        "If the screen is too bright, you can lowers the brightness.",
        "If you leave the gate open, the dog may run into the garden."
      ], 3, "If the screen is too bright, you can lower the brightness.", "Use the base form lower after the modal verb can."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Spot subtle form and punctuation errors in complex zero conditional rules and processes.",
    items: [
      question("conditionals-zero-conditional-l4-r1", [
        "Whenever one of the sensors detect smoke, the control panel sounds an alarm.",
        "If the documents are incomplete, the clerk returns the application.",
        "When a mixture cools too quickly, its surface sometimes cracks.",
        "If a package arrives damaged, customer service contacts the sender.",
        "If the system loses power, the backup unit starts automatically."
      ], 0, "Whenever one of the sensors detects smoke, the control panel sounds an alarm.", "The subject is one, not sensors, so use detects in the present simple."),
      question("conditionals-zero-conditional-l4-r2", [
        "If either valve remains open, water enters the pipe.",
        "When a witness gives a clear account, the investigation moves faster.",
        "If the server receives too many requests, it queues them.",
        "If the documents is incomplete, the clerk returns the application.",
        "Whenever the museum lends a painting, its staff record the condition."
      ], 3, "If the documents are incomplete, the clerk returns the application.", "Documents is plural, so use are in the present simple."),
      question("conditionals-zero-conditional-l4-r3", [
        "If a solution contains more salt than it can dissolve, crystals form at the bottom.",
        "If a package is damaged, the depot sends it back to the supplier.",
        "When a battery is exposed to heat, its chemicals becomes unstable.",
        "Whenever a person breathes slowly, their heart rate often decreases.",
        "When the projector overheats, it shuts down without warning."
      ], 2, "When a battery is exposed to heat, its chemicals become unstable.", "Chemicals is plural, so use the base form become, not becomes."),
      question("conditionals-zero-conditional-l4-r4", [
        "If a student cites every source, the reader can check the evidence.",
        "The river rises, when several days of rain fill the upper valley.",
        "Whenever the screen detects a touch, the menu opens.",
        "When a recipe contains fresh herbs, the sauce smells more fragrant.",
        "If a filter becomes clogged, the pump loses pressure."
      ], 1, "The river rises when several days of rain fill the upper valley.", "Do not put a comma before a when-clause that follows the main clause."),
      question("conditionals-zero-conditional-l4-r5", [
        "Whenever a lens gathers dust, the photographer cleans it carefully.",
        "If the tide is high, the lower path disappears beneath the water.",
        "When a contract includes a renewal clause, the solicitor checks its dates.",
        "If several small errors occur, the program displays a diagnostic report.",
        "If an instruction manual contain a warning, users read it before assembly."
      ], 4, "If an instruction manual contains a warning, users read it before assembly.", "The singular subject an instruction manual takes -s: contains."),
      question("conditionals-zero-conditional-l4-r6", [
        "When the temperature rises, the metal frame expands slightly.",
        "If a referee spots a foul, the match stops briefly.",
        "If a lens is scratched, the camera produces blurry images.",
        "Whenever a router loses its connection, it restart automatically.",
        "If the team reviews the data carefully, it notices unusual patterns."
      ], 3, "Whenever a router loses its connection, it restarts automatically.", "The router is singular, so use restarts in the present simple."),
      question("conditionals-zero-conditional-l4-r7", [
        "If the archive don't maintain a stable temperature, old papers deteriorate.",
        "If a museum displays a fragile object, it keeps the room dim.",
        "If a customer enters the wrong code, the account remains locked.",
        "Whenever a case reaches the review stage, an editor checks its references.",
        "When the soil is compact, rainwater runs off instead of soaking in."
      ], 0, "If the archive does not maintain a stable temperature, old papers deteriorate.", "Archive is singular, so use does not followed by the base verb maintain."),
      question("conditionals-zero-conditional-l4-r8", [
        "If a caller asks for technical support, transfer the call to the service desk.",
        "When the corridor lights switch off, the exit signs remain illuminated.",
        "Whenever the valve turns clockwise, the water flow slows down.",
        "If a parcel weighs more than the limit, the courier charges an extra fee.",
        "When the mixture reaches a boil, reduces the heat immediately."
      ], 4, "When the mixture reaches a boil, reduce the heat immediately.", "An imperative result uses the base verb reduce; it does not take -s."),
      question("conditionals-zero-conditional-l4-r9", [
        "If the water level rises, the warning light flashes.",
        "Whenever the stock count changes, the database updates the report.",
        "The machine stops, when its safety cover is opened.",
        "If the supervisor receives a complaint, they investigate it promptly.",
        "If a patient skips a dose, the pharmacist explains what to do."
      ], 2, "The machine stops when its safety cover is opened.", "Do not use a comma before a when-clause that follows the main clause."),
      question("conditionals-zero-conditional-l4-r10", [
        "When a recipe contains too much liquid, the dough becomes sticky.",
        "Whenever the sensor will detect movement, the lights turn on automatically.",
        "If a parcel has no return address, the depot holds it for review.",
        "A small leak worsens if nobody repairs it.",
        "If the greenhouse is too warm, the vents open."
      ], 1, "Whenever the sensor detects movement, the lights turn on automatically.", "Use the present simple after when or whenever for a general operating rule, not will."),
    ],
  },
];
