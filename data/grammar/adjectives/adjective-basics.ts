import type { MistakeLevel, MistakeOption } from "@/data/grammar/types";

type Phrase = readonly [adjective: string, noun: string];

const LEVEL_ONE: Phrase[] = [
  ["bright", "lantern"], ["green", "lantern"], ["golden", "lantern"], ["tiny", "lantern"], ["antique", "lantern"],
  ["narrow", "staircase"], ["steep", "staircase"], ["spiral", "staircase"], ["wooden", "staircase"], ["safe", "staircase"],
  ["fragile", "vase"], ["white", "vase"], ["blue", "vase"], ["empty", "vase"], ["decorative", "vase"],
  ["narrow", "bridge"], ["arched", "bridge"], ["curved", "bridge"], ["modern", "bridge"], ["sturdy", "bridge"],
  ["bright", "mirror"], ["round", "mirror"], ["dark", "mirror"], ["silver", "mirror"], ["tall", "mirror"],
  ["old", "camera"], ["digital", "camera"], ["compact", "camera"], ["expensive", "camera"], ["waterproof", "camera"],
  ["peaceful", "garden"], ["private", "garden"], ["wild", "garden"], ["botanical", "garden"], ["spacious", "garden"],
  ["rusty", "bicycle"], ["fast", "bicycle"], ["modern", "bicycle"], ["new", "bicycle"], ["silver", "bicycle"],
  ["tall", "tower"], ["ancient", "tower"], ["lonely", "tower"], ["distant", "tower"], ["dark", "tower"],
  ["golden", "compass"], ["damaged", "compass"], ["useful", "compass"], ["tiny", "compass"], ["reliable", "compass"],
];

const LEVEL_TWO: Phrase[] = [
  ["famous", "museum"], ["modern", "museum"], ["empty", "museum"], ["quiet", "museum"], ["spacious", "museum"],
  ["long", "corridor"], ["dark", "corridor"], ["narrow", "corridor"], ["empty", "corridor"], ["silent", "corridor"],
  ["sunny", "courtyard"], ["enclosed", "courtyard"], ["peaceful", "courtyard"], ["green", "courtyard"], ["muddy", "courtyard"],
  ["pale", "portrait"], ["vivid", "portrait"], ["colourful", "portrait"], ["enormous", "portrait"], ["delicate", "portrait"],
  ["velvet", "curtain"], ["striped", "curtain"], ["sheer", "curtain"], ["blue", "curtain"], ["decorative", "curtain"],
  ["distant", "lighthouse"], ["white", "lighthouse"], ["tall", "lighthouse"], ["historic", "lighthouse"], ["bright", "lighthouse"],
  ["large", "workroom"], ["spotless", "workroom"], ["noisy", "workroom"], ["bright", "workroom"], ["spacious", "workroom"],
  ["ancient", "archway"], ["ornate", "archway"], ["low", "archway"], ["grand", "archway"], ["wide", "archway"],
  ["busy", "market"], ["lively", "market"], ["outdoor", "market"], ["noisy", "market"], ["colourful", "market"],
  ["abstract", "painting"], ["famous", "painting"], ["detailed", "painting"], ["tiny", "painting"], ["expensive", "painting"],
];

const LEVEL_THREE: Phrase[] = [
  ["quiet", "engine"], ["warm", "engine"], ["smooth", "engine"], ["powerful", "engine"], ["noisy", "engine"],
  ["soft", "fabric"], ["rough", "fabric"], ["cool", "fabric"], ["damp", "fabric"], ["fresh", "fabric"],
  ["clean", "floor"], ["dry", "floor"], ["rough", "floor"], ["warm", "floor"], ["uneven", "floor"],
  ["smooth", "surface"], ["rough", "surface"], ["clean", "surface"], ["dry", "surface"], ["warm", "surface"],
  ["bitter", "coffee"], ["strong", "coffee"], ["cold", "coffee"], ["sweet", "coffee"], ["fresh", "coffee"],
  ["bright", "display"], ["dim", "display"], ["clear", "display"], ["sharp", "display"], ["colourful", "display"],
  ["calm", "weather"], ["pleasant", "weather"], ["clear", "weather"], ["cold", "weather"], ["mild", "weather"],
  ["clean", "pavement"], ["dry", "pavement"], ["rough", "pavement"], ["smooth", "pavement"], ["warm", "pavement"],
  ["cold", "metal"], ["warm", "metal"], ["smooth", "metal"], ["rough", "metal"], ["bright", "metal"],
  ["silent", "room"], ["dark", "room"], ["comfortable", "room"], ["warm", "room"], ["quiet", "room"],
];

const LEVEL_FOUR: Phrase[] = [
  ["quiet", "archive"], ["dark", "archive"], ["calm", "archive"], ["warm", "archive"], ["comfortable", "archive"],
  ["dark", "hallway"], ["quiet", "hallway"], ["safe", "hallway"], ["empty", "hallway"], ["bright", "hallway"],
  ["shady", "garden"], ["attractive", "garden"], ["pleasant", "garden"], ["colorful", "garden"], ["beautiful", "garden"],
  ["notable", "museum"], ["grand", "museum"], ["popular", "museum"], ["vast", "museum"], ["remarkable", "museum"],
  ["bright", "screen"], ["dim", "screen"], ["clear", "screen"], ["dark", "screen"], ["sharp", "screen"],
  ["strong", "bridge"], ["steep", "bridge"], ["unsafe", "bridge"], ["solid", "bridge"], ["busy", "bridge"],
  ["silent", "gallery"], ["empty", "gallery"], ["bright", "gallery"], ["modern", "gallery"], ["peaceful", "gallery"],
  ["narrow", "road"], ["safe", "road"], ["dangerous", "road"], ["busy", "road"], ["quiet", "road"],
  ["cold", "pool"], ["warm", "pool"], ["calm", "pool"], ["clear", "pool"], ["deep", "pool"],
  ["silent", "theatre"], ["popular", "theatre"], ["calm", "theatre"], ["dark", "theatre"], ["noisy", "theatre"],
];

const LEVEL_META = [
  { level: 1, title: "Starter", description: "Choose the adjective that fits before a noun." },
  { level: 2, title: "Developing", description: "Check adjective placement in fuller sentences." },
  { level: 3, title: "Intermediate", description: "Choose the adjective after a linking verb." },
  { level: 4, title: "Advanced", description: "Check adjective complements in complex sentences." },
] as const;

function shuffle<T>(items: T[], seed: number): T[] {
  const result = [...items];
  let state = seed || 1;
  for (let index = result.length - 1; index > 0; index -= 1) {
    state = (state * 48271) % 2147483647;
    const swapIndex = state % (index + 1);
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function adverbForm(adjective: string): string {
  if (adjective.endsWith("y")) return adjective.slice(0, -1) + "ily";
  if (adjective.endsWith("le")) return adjective.slice(0, -1) + "y";
  if (adjective.endsWith("ic")) return adjective + "ally";
  return adjective + "ly";
}

function sentenceFor(level: number, phrase: Phrase, wrong: boolean, roundIndex: number): string {
  const [adjective, noun] = phrase;
  const phraseText = wrong ? noun + " " + adjective : adjective + " " + noun;
  const predicate = wrong ? adverbForm(adjective) : adjective;
  if (level === 1) return "The " + phraseText + " was easy to spot.";
  if (level === 2) {
    const frames: Array<(value: string) => string> = [
      (value) => "During the visit, the guide pointed out the " + value + " before the group left.",
      (value) => "Before the doors closed, the guide showed everyone the " + value + " at the entrance.",
      (value) => "On the upper floor, visitors noticed the " + value + " beside a display.",
      (value) => "When the tour reached the main hall, the guide described the " + value + " to the group.",
      (value) => "Near the end of the tour, the students examined the " + value + " in detail.",
      (value) => "As the group crossed the gallery, the guide pointed to the " + value + " on the wall.",
      (value) => "After the side room opened, everyone could see the " + value + " near the entrance.",
      (value) => "At the back of the exhibition, visitors found the " + value + " beneath a lamp.",
      (value) => "While visitors explored the gallery, a guide showed the " + value + " to the group.",
      (value) => "Once the tour had ended, the group took a final look at the " + value + ".",
    ];
    return frames[roundIndex](phraseText);
  }
  if (level === 3) {
    const frames: Array<(subject: string, value: string) => string> = [
      (subject, value) => "The " + subject + " seemed " + value + " during the inspection.",
      (subject, value) => "It seemed " + value + " against the skin when we touched the " + subject + ".",
      (subject, value) => "She thought the " + subject + " seemed " + value + " as she walked across it.",
      (subject, value) => "They agreed that the " + subject + " seemed " + value + " after checking it by hand.",
      (subject, value) => "He said the " + subject + " seemed " + value + " after tasting it.",
      (subject, value) => "I thought the " + subject + " seemed " + value + " in the gallery.",
      (subject, value) => "We found that the " + subject + " seemed " + value + " after the storm passed.",
      (subject, value) => "At first, the " + subject + " seemed " + value + " after the rain.",
      (subject, value) => "You might think the " + subject + " seemed " + value + " to the touch.",
      (subject, value) => "By noon, the " + subject + " seemed " + value + " to the visitors.",
    ];
    return frames[roundIndex](noun, predicate);
  }
  const frames: Array<(subject: string, first: string, last: string) => string> = [
    (subject, first, last) => "Although the " + subject + " had seemed " + first + " in the photograph, it seemed " + last + " when we visited.",
    (subject, first, last) => "Even though the " + subject + " seemed " + first + " in the photo, it looked " + last + " in person.",
    (subject, first, last) => "While the " + subject + " had seemed " + first + " in the preview, it looked " + last + " in person.",
    (subject, first, last) => "The " + subject + ", which had seemed " + first + " in the photograph, looked " + last + " in person.",
    (subject, first, last) => "Since the " + subject + " had seemed " + first + " in the photograph, we expected it to look " + last + " in person.",
    (subject, first, last) => "After we saw the " + subject + " in the photograph, we expected it to seem " + first + " in person, and it looked " + last + " when we arrived.",
    (subject, first, last) => "When they visited the " + subject + ", it seemed " + first + " at first but remained " + last + " during the visit.",
    (subject, first, last) => "Despite the " + subject + " appearing " + first + " in the photograph, it seemed " + last + " in person.",
    (subject, first, last) => "At first, the " + subject + " seemed " + first + " on screen, but it felt " + last + " when we arrived.",
    (subject, first, last) => "By the time we entered, the " + subject + " seemed " + first + " from the entrance and still seemed " + last + " inside.",
  ];
  return frames[roundIndex](noun, adjective, predicate);
}

function makeLevel(level: number, phrases: Phrase[], meta: { level: number; title: string; description: string }): MistakeLevel {
  const items = Array.from({ length: 10 }, (_, roundIndex) => {
    const group = phrases.slice(roundIndex * 5, roundIndex * 5 + 5);
    const wrongIndex = (roundIndex * 3 + level) % 5;
    const options: MistakeOption[] = group.map((phrase, optionIndex) => {
      const incorrect = optionIndex === wrongIndex;
      const correction = sentenceFor(level, phrase, false, roundIndex);
      return {
        text: sentenceFor(level, phrase, incorrect, roundIndex),
        incorrect,
        ...(incorrect ? {
          correction,
          explanation: level <= 2
            ? "The adjective describes the noun, so it comes before the noun."
            : "After a linking verb such as seem, use an adjective to describe the subject."
        } : {})
      };
    });
    return {
      id: "adjectives-adjective-basics-l" + level + "-r" + (roundIndex + 1),
      options: shuffle(options, level * 1000 + roundIndex * 37 + 11),
    };
  });
  return { ...meta, items };
}

export const adjectiveBasicsLevels: MistakeLevel[] = [
  makeLevel(1, LEVEL_ONE, LEVEL_META[0]),
  makeLevel(2, LEVEL_TWO, LEVEL_META[1]),
  makeLevel(3, LEVEL_THREE, LEVEL_META[2]),
  makeLevel(4, LEVEL_FOUR, LEVEL_META[3]),
];
