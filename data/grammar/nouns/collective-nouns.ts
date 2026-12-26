import type { MistakeLevel, MistakeOption, MistakeRound } from "@/data/grammar/types";

type CorrectSentences = [string, string, string, string];

function question(id: string, correctSentences: CorrectSentences, incorrectSentence: string, incorrectIndex: number, correction: string, explanation: string): MistakeRound {
  const sentences = [...correctSentences];
  sentences.splice(incorrectIndex, 0, incorrectSentence);
  const options: MistakeOption[] = sentences.map((text, index) => index === incorrectIndex
    ? { text, incorrect: true, correction, explanation }
    : { text, incorrect: false });
  return { id, options };
}

export const collectiveNounsMistakeLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Recognise common collective nouns for people, animals, and things.",
    items: [
      question("nouns-collective-nouns-l1-r1", [        "The choir met in the conference room before noon.",
        "The choir reviewed the proposal during its monthly meeting.",
        "The choir welcomed the visitors at the main entrance.",
        "The choir prepared a statement for the local newspaper."
      ], "A herd of cattles gathered near the river.", 0, "A herd of cattle gathered near the river.", "Cattle is already plural and does not take an -s ending."),
      question("nouns-collective-nouns-l1-r2", [        "The choir travelled together to the regional final.",
        "The choir finished its work ahead of the deadline.",
        "The choir gathered in the hall after the ceremony.",
        "The choir returned to the building just before sunset."
      ], "A bouquet flowers was placed beside the guest book.", 1, "A bouquet of flowers was placed beside the guest book.", "Use of between a collective noun and the group it describes."),
      question("nouns-collective-nouns-l1-r3", [        "The research crew met in the conference room before noon.",
        "The research crew reviewed the proposal during its monthly meeting.",
        "The research crew welcomed the visitors at the main entrance.",
        "The research crew prepared a statement for the local newspaper."
      ], "A pride of lion rested in the shade.", 2, "A pride of lions rested in the shade.", "Use the plural noun lions after a collective noun that names the group."),
      question("nouns-collective-nouns-l1-r4", [        "The research crew travelled together to the regional final.",
        "The research crew finished its work ahead of the deadline.",
        "The research crew gathered in the hall after the ceremony.",
        "The research crew returned to the building just before sunset."
      ], "A team of player trained at the new sports centre.", 3, "A team of players trained at the new sports centre.", "Use a plural noun after a collective noun referring to several people."),
      question("nouns-collective-nouns-l1-r5", [        "A panel of judges met in the conference room before noon.",
        "A panel of judges reviewed the proposal during its monthly meeting.",
        "A panel of judges welcomed the visitors at the main entrance.",
        "A panel of judges prepared a statement for the local newspaper."
      ], "A panel of expert reviewed the application.", 4, "A panel of experts reviewed the application.", "Use a plural noun after a collective noun referring to several people."),
      question("nouns-collective-nouns-l1-r6", [        "A panel of judges travelled together to the regional final.",
        "A panel of judges finished its work ahead of the deadline.",
        "A panel of judges gathered in the hall after the ceremony.",
        "A panel of judges returned to the building just before sunset."
      ], "The bunch of flowers were arranged in a glass vase.", 0, "The bunch of flowers was arranged in a glass vase.", "Bunch is the singular head noun, so use was."),
      question("nouns-collective-nouns-l1-r7", [        "The committee met in the conference room before noon.",
        "The committee reviewed the proposal during its monthly meeting.",
        "The committee welcomed the visitors at the main entrance.",
        "The committee prepared a statement for the local newspaper."
      ], "The family members was travelling in separate cars.", 1, "The family members were travelling in separate cars.", "Members is plural, so use were."),
      question("nouns-collective-nouns-l1-r8", [        "The committee travelled together to the regional final.",
        "The committee finished its work ahead of the deadline.",
        "The committee gathered in the hall after the ceremony.",
        "The committee returned to the building just before sunset."
      ], "A gaggle geese crossed the road near the farm.", 2, "A gaggle of geese crossed the road near the farm.", "Use of in the collective phrase a gaggle of geese."),
      question("nouns-collective-nouns-l1-r9", [        "The cast met in the conference room before noon.",
        "The cast reviewed the proposal during its monthly meeting.",
        "The cast welcomed the visitors at the main entrance.",
        "The cast prepared a statement for the local newspaper."
      ], "A school of whale was spotted beyond the bay.", 3, "A school of whales was spotted beyond the bay.", "Use a plural noun after a collective noun for a group of animals."),
      question("nouns-collective-nouns-l1-r10", [        "The cast travelled together to the regional final.",
        "The cast finished its work ahead of the deadline.",
        "The cast gathered in the hall after the ceremony.",
        "The cast returned to the building just before sunset."
      ], "The herd of sheeps moved toward the open field.", 4, "The herd of sheep moved toward the open field.", "Sheep has the same singular and plural form; do not add -s."),
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Apply agreement with collective nouns and their members.",
    items: [
      question("nouns-collective-nouns-l2-r1", [        "The orchestra met in the conference room before noon.",
        "The orchestra reviewed the proposal during its monthly meeting.",
        "The orchestra welcomed the visitors at the main entrance.",
        "The orchestra prepared a statement for the local newspaper."
      ], "A team of players are preparing for its first match.", 0, "A team of players is preparing for its first match.", "The singular head noun team takes a singular verb when acting as one unit."),
      question("nouns-collective-nouns-l2-r2", [        "The orchestra travelled together to the regional final.",
        "The orchestra finished its work ahead of the deadline.",
        "The orchestra gathered in the hall after the ceremony.",
        "The orchestra returned to the building just before sunset."
      ], "The team members is wearing matching jackets.", 1, "The team members are wearing matching jackets.", "Members is plural, so use are."),
      question("nouns-collective-nouns-l2-r3", [        "The crowd met in the conference room before noon.",
        "The crowd reviewed the proposal during its monthly meeting.",
        "The crowd welcomed the visitors at the main entrance.",
        "The crowd prepared a statement for the local newspaper."
      ], "The family members has chosen different hotels.", 2, "The family members have chosen different hotels.", "Members is plural, so use have."),
      question("nouns-collective-nouns-l2-r4", [        "The crowd travelled together to the regional final.",
        "The crowd finished its work ahead of the deadline.",
        "The crowd gathered in the hall after the ceremony.",
        "The crowd returned to the building just before sunset."
      ], "The committee members has issued separate statements.", 3, "The committee members have issued separate statements.", "Members is plural, so use have."),
      question("nouns-collective-nouns-l2-r5", [        "The family met in the conference room before noon.",
        "The family reviewed the proposal during its monthly meeting.",
        "The family welcomed the visitors at the main entrance.",
        "The family prepared a statement for the local newspaper."
      ], "A pack of dogs were resting under the trees.", 4, "A pack of dogs was resting under the trees.", "Pack is the singular collective noun, so use was."),
      question("nouns-collective-nouns-l2-r6", [        "The family travelled together to the regional final.",
        "The family finished its work ahead of the deadline.",
        "The family gathered in the hall after the ceremony.",
        "The family returned to the building just before sunset."
      ], "The committee members has submitted their final reports.", 0, "The committee members have submitted their final reports.", "Members is plural, so use have."),
      question("nouns-collective-nouns-l2-r7", [        "The class met in the conference room before noon.",
        "The class reviewed the proposal during its monthly meeting.",
        "The class welcomed the visitors at the main entrance.",
        "The class prepared a statement for the local newspaper."
      ], "The staff members has agreed to different closing times.", 1, "The staff members have agreed to different closing times.", "Members is plural, so use have."),
      question("nouns-collective-nouns-l2-r8", [        "The class travelled together to the regional final.",
        "The class finished its work ahead of the deadline.",
        "The class gathered in the hall after the ceremony.",
        "The class returned to the building just before sunset."
      ], "The crowd members was blocking the only fire exit.", 2, "The crowd members were blocking the only fire exit.", "Members is plural, so use were."),
      question("nouns-collective-nouns-l2-r9", [        "The board met in the conference room before noon.",
        "The board reviewed the proposal during its monthly meeting.",
        "The board welcomed the visitors at the main entrance.",
        "The board prepared a statement for the local newspaper."
      ], "The crew members was checking the boat.", 3, "The crew members were checking the boat.", "Members is plural, so use were."),
      question("nouns-collective-nouns-l2-r10", [        "The board travelled together to the regional final.",
        "The board finished its work ahead of the deadline.",
        "The board gathered in the hall after the ceremony.",
        "The board returned to the building just before sunset."
      ], "The team members is celebrating their individual awards.", 4, "The team members are celebrating their individual awards.", "Members is plural, so use are."),
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Distinguish collective nouns from plural nouns that name individual members.",
    items: [
      question("nouns-collective-nouns-l3-r1", [        "The audience met in the conference room before noon.",
        "The audience reviewed the proposal during its monthly meeting.",
        "The audience welcomed the visitors at the main entrance.",
        "The audience prepared a statement for the local newspaper."
      ], "The police is investigating the damage to the station.", 0, "The police are investigating the damage to the station.", "Police is plural in standard English and takes a plural verb."),
      question("nouns-collective-nouns-l3-r2", [        "The audience travelled together to the regional final.",
        "The audience finished its work ahead of the deadline.",
        "The audience gathered in the hall after the ceremony.",
        "The audience returned to the building just before sunset."
      ], "The cattle is grazing in the field beyond the road.", 1, "The cattle are grazing in the field beyond the road.", "Cattle is plural and takes a plural verb."),
      question("nouns-collective-nouns-l3-r3", [        "The team met in the conference room before noon.",
        "The team reviewed the proposal during its monthly meeting.",
        "The team welcomed the visitors at the main entrance.",
        "The team prepared a statement for the local newspaper."
      ], "The members of the choir is collecting donations.", 2, "The members of the choir are collecting donations.", "The head noun is members, which is plural, so use are."),
      question("nouns-collective-nouns-l3-r4", [        "The team travelled together to the regional final.",
        "The team finished its work ahead of the deadline.",
        "The team gathered in the hall after the ceremony.",
        "The team returned to the building just before sunset."
      ], "A pair of binoculars were left on the bus.", 3, "A pair of binoculars was left on the bus.", "Pair is the singular head noun, so it takes was."),
      question("nouns-collective-nouns-l3-r5", [        "A litter of kittens crossed the meadow shortly after sunrise.",
        "A litter of kittens rested beneath the trees during the heat.",
        "A litter of kittens moved toward the river before sunset.",
        "A litter of kittens searched the shoreline for food."
      ], "The jury members has compared their notes.", 4, "The jury members have compared their notes.", "Members is plural, so use have."),
      question("nouns-collective-nouns-l3-r6", [        "A litter of kittens disappeared into the tall grass.",
        "A litter of kittens gathered near the watering hole.",
        "A litter of kittens passed beyond the old stone bridge.",
        "A litter of kittens settled in a sheltered place for the night."
      ], "The people in the waiting room is becoming impatient.", 0, "The people in the waiting room are becoming impatient.", "People is plural and takes a plural verb."),
      question("nouns-collective-nouns-l3-r7", [        "A swarm of bees crossed the meadow shortly after sunrise.",
        "A swarm of bees rested beneath the trees during the heat.",
        "A swarm of bees moved toward the river before sunset.",
        "A swarm of bees searched the shoreline for food."
      ], "The members of the board has signed the document.", 1, "The members of the board have signed the document.", "Members is the plural head noun, so use have."),
      question("nouns-collective-nouns-l3-r8", [        "A swarm of bees disappeared into the tall grass.",
        "A swarm of bees gathered near the watering hole.",
        "A swarm of bees passed beyond the old stone bridge.",
        "A swarm of bees settled in a sheltered place for the night."
      ], "The cattle is being moved to a larger pasture.", 2, "The cattle are being moved to a larger pasture.", "Cattle is a plural noun and takes are."),
      question("nouns-collective-nouns-l3-r9", [        "A pack of wolves crossed the meadow shortly after sunrise.",
        "A pack of wolves rested beneath the trees during the heat.",
        "A pack of wolves moved toward the river before sunset.",
        "A pack of wolves searched the shoreline for food."
      ], "The family members has packed their separate bags.", 3, "The family members have packed their separate bags.", "Members is plural, so use have."),
      question("nouns-collective-nouns-l3-r10", [        "A pack of wolves disappeared into the tall grass.",
        "A pack of wolves gathered near the watering hole.",
        "A pack of wolves passed beyond the old stone bridge.",
        "A pack of wolves settled in a sheltered place for the night."
      ], "The members of the jury has asked to see the photograph.", 4, "The members of the jury have asked to see the photograph.", "Members is plural, so use have."),
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Apply collective noun agreement across complex sentence structures.",
    items: [
      question("nouns-collective-nouns-l4-r1", [        "A pod of dolphins crossed the meadow shortly after sunrise.",
        "A pod of dolphins rested beneath the trees during the heat.",
        "A pod of dolphins moved toward the river before sunset.",
        "A pod of dolphins searched the shoreline for food."
      ], "A number of witnesses has contacted the investigation team.", 0, "A number of witnesses have contacted the investigation team.", "A number of means several and takes a plural verb."),
      question("nouns-collective-nouns-l4-r2", [        "A pod of dolphins disappeared into the tall grass.",
        "A pod of dolphins gathered near the watering hole.",
        "A pod of dolphins passed beyond the old stone bridge.",
        "A pod of dolphins settled in a sheltered place for the night."
      ], "The pair of scissors are stored in the top drawer.", 1, "The pair of scissors is stored in the top drawer.", "Pair is singular and takes is, even though scissors is plural in form."),
      question("nouns-collective-nouns-l4-r3", [        "A herd of deer crossed the meadow shortly after sunrise.",
        "A herd of deer rested beneath the trees during the heat.",
        "A herd of deer moved toward the river before sunset.",
        "A herd of deer searched the shoreline for food."
      ], "The students in the class has completed separate assignments.", 2, "The students in the class have completed separate assignments.", "Students is plural, so use have."),
      question("nouns-collective-nouns-l4-r4", [        "A herd of deer disappeared into the tall grass.",
        "A herd of deer gathered near the watering hole.",
        "A herd of deer passed beyond the old stone bridge.",
        "A herd of deer settled in a sheltered place for the night."
      ], "The members of the panel has reviewed each application.", 3, "The members of the panel have reviewed each application.", "Members is the plural subject, so use have."),
      question("nouns-collective-nouns-l4-r5", [        "A school of fish crossed the meadow shortly after sunrise.",
        "A school of fish rested beneath the trees during the heat.",
        "A school of fish moved toward the river before sunset.",
        "A school of fish searched the shoreline for food."
      ], "The committee members has different views on the proposal.", 4, "The committee members have different views on the proposal.", "Members is plural, so use have."),
      question("nouns-collective-nouns-l4-r6", [        "A school of fish disappeared into the tall grass.",
        "A school of fish gathered near the watering hole.",
        "A school of fish passed beyond the old stone bridge.",
        "A school of fish settled in a sheltered place for the night."
      ], "The jury members has discussed their separate opinions.", 0, "The jury members have discussed their separate opinions.", "Members is plural, so use have."),
      question("nouns-collective-nouns-l4-r7", [        "A bunch of keys remained in the drawer until Monday.",
        "A bunch of keys was placed beside the front door before lunch.",
        "A bunch of keys turned up in the storage room after the move.",
        "A bunch of keys was left on the counter during the meeting."
      ], "The people in the gallery was asked to move away.", 1, "The people in the gallery were asked to move away.", "People is plural, so use were."),
      question("nouns-collective-nouns-l4-r8", [        "A bunch of keys had been stored in the cabinet for years.",
        "A bunch of keys was found beneath the desk that morning.",
        "A bunch of keys was moved to a safer place before the storm.",
        "A bunch of keys was kept near the entrance for easy access."
      ], "The number of volunteers are listed on the noticeboard.", 2, "The number of volunteers is listed on the noticeboard.", "The number is the singular head noun, so use is."),
      question("nouns-collective-nouns-l4-r9", [        "A collection of old coins remained in the drawer until Monday.",
        "A collection of old coins was placed beside the front door before lunch.",
        "A collection of old coins turned up in the storage room after the move.",
        "A collection of old coins was left on the counter during the meeting."
      ], "The individual crew members was preparing their reports.", 3, "The individual crew members were preparing their reports.", "Members is plural, so use were."),
      question("nouns-collective-nouns-l4-r10", [        "A collection of old coins had been stored in the cabinet for years.",
        "A collection of old coins was found beneath the desk that morning.",
        "A collection of old coins was moved to a safer place before the storm.",
        "A collection of old coins was kept near the entrance for easy access."
      ], "The number of people waiting outside are growing quickly.", 4, "The number of people waiting outside is growing quickly.", "The number is singular and takes is."),
    ],
  },
];
