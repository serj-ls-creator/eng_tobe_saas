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

export const compoundNounsMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Recognise common compound nouns written as separate words or as one word.",
    items: [
      question("nouns-compound-nouns-l1-r1", [
        "The post office closes at five on Saturdays.",
        "A library card is needed to borrow these books.",
        "Their train station is two streets from the hotel.",
        "The swimming pool is closed for cleaning today.",
      ], "The highspeed train arrived before dawn.", 0, "The high-speed train arrived before dawn.", "Use a hyphen in the compound adjective high-speed before a noun."),
      question("nouns-compound-nouns-l1-r2", [
        "The airport bus leaves from outside the main entrance.",
        "We found a sunflower growing beside the garden wall.",
        "Please place your notebook on the front table.",
        "The notebook was left under the desk.",
      ], "The customer mailed the parcel from the postoffice.", 1, "The customer mailed the parcel from the post office.", "Post office is an open compound noun, written as two words."),
      question("nouns-compound-nouns-l1-r3", [
        "The children left their backpacks in the classroom.",
        "We stopped at the café beside the station.",
        "The full moon appeared above the hills after sunset.",
        "She put the clean towels in the bathroom cabinet.",
      ], "The hotel guest left his key in the bed room.", 2, "The hotel guest left his key in the bedroom.", "Bedroom is a closed compound noun, written as one word."),
      question("nouns-compound-nouns-l1-r4", [
        "His bedroom window faces the quiet courtyard.",
        "The fire alarm sounded just after the doors opened.",
        "They bought a new coffee table for the sitting room.",
        "The coffee table was delivered this morning.",
      ], "The soccerfield was closed after the storm.", 3, "The soccer field was closed after the storm.", "Soccer field is an open compound noun, written as two words."),
      question("nouns-compound-nouns-l1-r5", [
        "The toothpaste is in the small drawer by the sink.",
        "We waited at the bus stop until the rain eased.",
        "The newspaper was delivered before breakfast.",
        "A fire alarm was installed in the hallway.",
      ], "She left her sun glasses in the taxi.", 4, "She left her sunglasses in the taxi.", "Sunglasses is a closed compound noun, written as one word."),
      question("nouns-compound-nouns-l1-r6", [
        "The raincoat kept him dry on the walk home.",
        "A post box stands outside the village shop.",
        "The children made a snowman in the front garden.",
        "We need to replace the door handle in the hallway.",
      ], "The book case was delivered on Monday.", 0, "The bookcase was delivered on Monday.", "Bookcase is a closed compound noun, written as one word."),
      question("nouns-compound-nouns-l1-r7", [
        "The classroom was quiet during the reading test.",
        "The water bottle fell from her bag.",
        "Please put the water bottle beside your bag.",
        "Our football team practises on Wednesday evenings.",
      ], "They watched a foot ball match at the community centre.", 1, "They watched a football match at the community centre.", "Football is a closed compound noun, written as one word."),
      question("nouns-compound-nouns-l1-r8", [
        "The airport opened a second security lane this morning.",
        "We ate lunch in the dining room near the garden.",
        "The classroom opens at eight.",
        "The shop sells notebooks made from recycled paper.",
      ], "A thunder storm damaged the garden fence last night.", 2, "A thunderstorm damaged the garden fence last night.", "Thunderstorm is a closed compound noun, written as one word."),
      question("nouns-compound-nouns-l1-r9", [
        "The sunset coloured the clouds above the harbour.",
        "We left the keys on the kitchen counter.",
        "Their bedroom has a small balcony overlooking the street.",
        "The kitchen counter was wiped after dinner.",
      ], "The coffeetable was repaired before the new tenants arrived.", 3, "The coffee table was repaired before the new tenants arrived.", "Coffee table is an open compound noun, written as two words."),
      question("nouns-compound-nouns-l1-r10", [
        "A police officer directed traffic around the roadworks.",
        "The team packed its equipment into a toolbox.",
        "We watched a rainbow form above the football field.",
        "The coffee shop on the corner opens early.",
      ], "A book shelf was fitted in the hallway.", 4, "A bookshelf was fitted in the hallway.", "Bookshelf is a closed compound noun, written as one word."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Use standard closed, open, and hyphenated compound nouns in context.",
    items: [
      question("nouns-compound-nouns-l2-r1", [
        "The haircut took less than half an hour.",
        "The children waited in the school yard after class.",
        "A check-in desk is beside the hotel entrance.",
        "They used a tooth brush to clean the small model.",
      ], "The trafficlight changed just as the bus arrived.", 0, "The traffic light changed just as the bus arrived.", "Traffic light is an open compound noun, written as two words."),
      question("nouns-compound-nouns-l2-r2", [
        "The editor-in-chief approved the article before publication.",
        "A police officer spoke with the witnesses outside.",
        "The washing machine stopped during the final cycle.",
        "The police officer spoke to the driver.",
      ], "The rain coat was too warm for the walk.", 1, "The raincoat was too warm for the walk.", "Raincoat is a closed compound noun, written as one word."),
      question("nouns-compound-nouns-l2-r3", [
        "My sister-in-law is visiting us next weekend.",
        "The post office kept the parcel behind the counter.",
        "The fire exit must remain clear at all times.",
        "The new water bottle leaked inside her backpack.",
      ], "A tooth brush was left beside the sink.", 2, "A toothbrush was left beside the sink.", "Toothbrush is a closed compound noun, written as one word."),
      question("nouns-compound-nouns-l2-r4", [
        "The bus stop is opposite the community centre.",
        "We ordered a birthday cake for the family dinner.",
        "An editor-in-chief's meeting is scheduled for Tuesday.",
        "She kept the spare key in her coat pocket.",
      ], "They stopped at the swimmingpool before lunch.", 3, "They stopped at the swimming pool before lunch.", "Swimming pool is an open compound noun, written as two words."),
      question("nouns-compound-nouns-l2-r5", [
        "The firefighters arrived before the smoke reached the upstairs rooms.",
        "Her mother-in-law sent a card for the new baby.",
        "A passer-by reported the broken sign.",
        "The newspaper printed the results on its front page.",
      ], "The book shop closes at six on weekdays.", 4, "The bookshop closes at six on weekdays.", "Bookshop is normally written as one closed compound word."),
      question("nouns-compound-nouns-l2-r6", [
        "The passer-by pointed us toward the nearest bus stop.",
        "We made a reservation at the coffee shop near campus.",
        "The bedroom light was left on all night.",
        "They bought a new pair of ear phones for the trip.",
      ], "A class room was reserved for the evening course.", 0, "A classroom was reserved for the evening course.", "Classroom is a closed compound noun, written as one word."),
      question("nouns-compound-nouns-l2-r7", [
        "The check-in procedure is explained in the confirmation email.",
        "The security guard waited near the main entrance.",
        "The staff meeting starts as soon as the shop closes.",
        "We packed a first-aid kit for the mountain walk.",
      ], "The two sister-in-laws travelled together for the wedding.", 1, "The two sisters-in-law travelled together for the wedding.", "The plural of sister-in-law is sisters-in-law; pluralise the first element."),
      question("nouns-compound-nouns-l2-r8", [
        "The dining room was set up for the evening meal.",
        "They left the spare shoes beside the front door.",
        "My brother-in-law works at the airport nearby.",
        "A coffee table was delivered today.",
      ], "A sun flower grew next to the fence.", 2, "A sunflower grew next to the fence.", "Sunflower is a closed compound noun, written as one word."),
      question("nouns-compound-nouns-l2-r9", [
        "The bookstore is across the street from the museum.",
        "A mother-in-law's advice helped us plan the move.",
        "The fire alarm was tested during the safety drill.",
        "A full moon appeared over the quiet harbour.",
      ], "A fire fighter guided visitors out of the building.", 3, "A firefighter guided visitors out of the building.", "Firefighter is a closed compound noun, written as one word."),
      question("nouns-compound-nouns-l2-r10", [
        "The post office is closed on public holidays.",
        "The classroom windows were open during the lesson.",
        "A check-in assistant helped us find the right desk.",
        "The football team practised on the new playing field.",
      ], "The traveller kept the tickets inside a pass port wallet.", 4, "The traveller kept the tickets inside a passport wallet.", "Passport is a closed compound noun, written as one word."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Form plurals and possessives of compound nouns and identify their head words.",
    items: [
      question("nouns-compound-nouns-l3-r1", [
        "The editors-in-chief met before the special issue was published.",
        "The two sisters-in-law planned a family reunion.",
        "A runner-up received a certificate after the final race.",
        "The first-aid kit was stored in the cabinet.",
      ], "The snowmans' scarf was bright red.", 0, "The snowman's scarf was bright red.", "Snowman is singular here; add apostrophe + s to form its possessive."),
      question("nouns-compound-nouns-l3-r2", [
        "The passer-by's bicycle was locked beside the station.",
        "The brothers-in-law arrived in separate cars.",
        "The editor-in-chief's notes were attached to the draft.",
        "Several runners-up were invited to the awards ceremony.",
      ], "The snow mans scarf was hanging by the door.", 1, "The snowman's scarf was hanging by the door.", "Snowman is written as one word; add apostrophe + s for the possessive."),
      question("nouns-compound-nouns-l3-r3", [
        "A passer-by stopped to help the cyclist.",
        "The two mothers-in-law sat together at the reception.",
        "The sisters-in-law's travel plans changed after the flight was cancelled.",
        "The attorney general answered questions after the hearing.",
      ], "The snowmans' gloves were left in the shed.", 2, "The snowmen's gloves were left in the shed.", "The plural of snowman is snowmen; add apostrophe + s to form the possessive."),
      question("nouns-compound-nouns-l3-r4", [
        "The attorneys general reviewed the new regulations.",
        "The assistant editor checked the photographs for captions.",
        "Three passers-by reported seeing the same vehicle.",
        "The commanders-in-chief attended the formal ceremony.",
      ], "The runner-ups waited beside the finish line.", 3, "The runners-up waited beside the finish line.", "In runner-up, form the plural on the first element: runners-up."),
      question("nouns-compound-nouns-l3-r5", [
        "The sister-in-law's travel plans changed at short notice.",
        "The courts-martial reviewed the evidence in private.",
        "Both editors-in-chief signed the publication agreement.",
        "The passers-by gave separate accounts of the event.",
      ], "The runner-ups' certificates were mailed after the event.", 4, "The runners-up's certificates were mailed after the event.", "The plural is runners-up; add the possessive marker to the final element."),
      question("nouns-compound-nouns-l3-r6", [
        "The mothers-in-law's holiday plans were discussed over lunch.",
        "The editor-in-chief approved the headline before publication.",
        "A passer-by found the missing wallet near the bus stop.",
        "The runners-up received medals after the final match.",
      ], "The snowmans' toys were packed away after the holiday.", 0, "The snowmen's toys were packed away after the holiday.", "The plural of snowman is snowmen, so the possessive is snowmen's."),
      question("nouns-compound-nouns-l3-r7", [
        "The assistant editor prepared a clean copy of the interview.",
        "Two attorneys general attended the international conference.",
        "The passers-by were asked to describe what they had seen.",
        "The coffee table was moved into the lounge.",
      ], "The runner-ups were invited to the ceremony.", 1, "The runners-up were invited to the ceremony.", "In runner-up, pluralise the first element: runners-up."),
      question("nouns-compound-nouns-l3-r8", [
        "My brother-in-law's workshop is behind the hardware store.",
        "The two runners-up shared the prize money equally.",
        "A passer-by's report helped locate the damaged vehicle.",
        "The school bus arrived ten minutes late.",
      ], "The two attorneys generals met to discuss the contract.", 2, "The two attorneys general met to discuss the contract.", "The plural of attorney general is attorneys general; pluralise attorney."),
      question("nouns-compound-nouns-l3-r9", [
        "The editors-in-chief's joint statement was released on Monday.",
        "The attorney general's office issued a public notice.",
        "The mothers-in-law arranged a lunch for the whole family.",
        "A runner-up's photograph appeared in the local paper.",
      ], "The snowmans' hats were left in the hall.", 3, "The snowmen's hats were left in the hall.", "The plural of snowman is snowmen; add apostrophe + s for possession."),
      question("nouns-compound-nouns-l3-r10", [
        "The two sisters-in-law shared a room during the conference.",
        "A passer-by called the emergency number from the station.",
        "The attorney general's remarks were quoted in the newspaper.",
        "The bus stop was closed for repairs.",
      ], "The snowmans' scarves were knitted by hand.", 4, "The snowmen's scarves were knitted by hand.", "The plural of snowman is snowmen, so the possessive form is snowmen's."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Use compound nouns precisely in complex phrases, modifiers, and formal contexts.",
    items: [
      question("nouns-compound-nouns-l4-r1", [
        "The commander-in-chief's statement was read to the assembled officers.",
        "Both sisters-in-law's children were invited to the ceremony.",
        "The attorney general's office released the updated guidance.",
        "Several passers-by provided details about the road closure.",
      ], "The snowmans' toys were donated to the nursery.", 1, "The snowmen's toys were donated to the nursery.", "The plural of snowman is snowmen; add apostrophe + s for possession."),
      question("nouns-compound-nouns-l4-r2", [
        "The runners-up's names were printed in the event programme.",
        "A passer-by's account was included in the official report.",
        "The editor-in-chief reviewed the final version personally.",
        "The bookshelf was built beside the window.",
      ], "The sisters-in-laws' luggage was sent to the wrong hotel.", 2, "The sisters-in-law's luggage was sent to the wrong hotel.", "The plural of sister-in-law is sisters-in-law; place the possessive marker at the end."),
      question("nouns-compound-nouns-l4-r3", [
        "The sisters-in-law's travel arrangements were confirmed by email.",
        "The former editor-in-chief gave a talk about investigative reporting.",
        "The attorneys general met to discuss the proposed changes.",
        "The fire alarm was tested before opening.",
      ], "The runners-up' certificates were printed with the wrong date.", 3, "The runners-up's certificates were printed with the wrong date.", "Add the possessive marker to the end of the plural compound runners-up."),
      question("nouns-compound-nouns-l4-r4", [
        "The attorney general's decision was challenged in court.",
        "The editor-in-chief's assistant booked the interview room.",
        "The runners-up's certificates were mailed the following week.",
        "The mothers-in-law organised a joint birthday celebration.",
      ], "The two sisters-in-laws' children were invited to the picnic.", 4, "The two sisters-in-law's children were invited to the picnic.", "The plural is sisters-in-law; add the possessive marker to the final element."),
      question("nouns-compound-nouns-l4-r5", [
        "The raincoat was hanging by the entrance.",
        "A passer-by's quick response prevented further damage.",
        "The sisters-in-law booked separate rooms for the retreat.",
        "The outgoing editor-in-chief thanked the staff for their work.",
      ], "The snowmans' gloves were found beside the back steps.", 0, "The snowmen's gloves were found beside the back steps.", "The plural of snowman is snowmen; the possessive is snowmen's."),
      question("nouns-compound-nouns-l4-r6", [
        "The new assistant editor prepared the photographs for print.",
        "The attorneys general's joint recommendation was made public.",
        "A passer-by directed the ambulance to the correct entrance.",
        "Several sisters-in-law attended the family gathering.",
      ], "The snowmans' hats were stacked beside the coat rack.", 1, "The snowmen's hats were stacked beside the coat rack.", "The plural of snowman is snowmen; add apostrophe + s for possession."),
      question("nouns-compound-nouns-l4-r7", [
        "The editor-in-chief's instructions were followed by the entire team.",
        "A passer-by's photograph appeared on the front page.",
        "The sunset was visible from the balcony.",
        "The attorneys general reviewed the evidence separately.",
      ], "The runner-ups' names were read out after the final.", 2, "The runners-up's names were read out after the final.", "The plural is runners-up; add the possessive marker at the end."),
      question("nouns-compound-nouns-l4-r8", [
        "The former commander-in-chief spoke to the press after the hearing.",
        "The runners-up's names were added to the results page.",
        "The attorney general's deputy answered questions from reporters.",
        "Two passers-by's reports described the same vehicle.",
      ], "The sisters-in-laws' luggage was held at the station.", 3, "The sisters-in-law's luggage was held at the station.", "The plural is sisters-in-law; its possessive marker goes at the end."),
      question("nouns-compound-nouns-l4-r9", [
        "The sisters-in-law's invitation arrived several days ago.",
        "The assistant editor checked every photograph before publication.",
        "A passer-by's statement was included in the investigation.",
        "The attorneys general's offices exchanged the final documents.",
      ], "The snowmans' mittens were left beside the fireplace.", 4, "The snowmen's mittens were left beside the fireplace.", "The plural of snowman is snowmen, so use snowmen's for possession."),
      question("nouns-compound-nouns-l4-r10", [
        "The editors-in-chief's decision was announced after the review.",
        "The attorney general's office requested an additional report.",
        "The passer-by's bicycle was found beside the station.",
        "The snowman was decorated by the children.",
      ], "The sisters-in-laws' books were sent to the new address.", 0, "The sisters-in-law's books were sent to the new address.", "The plural of sister-in-law is sisters-in-law; add the possessive marker at the end."),
    ],
  },
];
