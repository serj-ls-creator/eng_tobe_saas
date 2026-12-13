import type { MistakeLevel } from "@/data/grammar/types";

export const adjectiveBasicsLevels: MistakeLevel[] = [
  {
    level: 1,
    title: "Starter",
    description: "Choose the adjective that fits before a noun.",
    items: [
      {
        id: "adjectives-adjective-basics-l1-r1",
        options: [
          { text: "The antique lantern was easy to spot.", incorrect: false },
          { text: "The bright lantern was easy to spot.", incorrect: false },
          { text: "The golden lantern was easy to spot.", incorrect: false },
          { text: "The tiny lantern was easy to spot.", incorrect: false },
          { text: "The lantern green was easy to spot.", incorrect: true, correction: "The green lantern was easy to spot.", explanation: "The adjective describes the noun, so it comes before the noun." },
        ],
      },
      {
        id: "adjectives-adjective-basics-l1-r2",
        options: [
          { text: "The staircase safe was easy to spot.", incorrect: true, correction: "The safe staircase was easy to spot.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "The spiral staircase was easy to spot.", incorrect: false },
          { text: "The narrow staircase was easy to spot.", incorrect: false },
          { text: "The steep staircase was easy to spot.", incorrect: false },
          { text: "The wooden staircase was easy to spot.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l1-r3",
        options: [
          { text: "The white vase was easy to spot.", incorrect: false },
          { text: "The decorative vase was easy to spot.", incorrect: false },
          { text: "The empty vase was easy to spot.", incorrect: false },
          { text: "The vase blue was easy to spot.", incorrect: true, correction: "The blue vase was easy to spot.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "The fragile vase was easy to spot.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l1-r4",
        options: [
          { text: "The sturdy bridge was easy to spot.", incorrect: false },
          { text: "The bridge narrow was easy to spot.", incorrect: true, correction: "The narrow bridge was easy to spot.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "The arched bridge was easy to spot.", incorrect: false },
          { text: "The modern bridge was easy to spot.", incorrect: false },
          { text: "The curved bridge was easy to spot.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l1-r5",
        options: [
          { text: "The round mirror was easy to spot.", incorrect: false },
          { text: "The dark mirror was easy to spot.", incorrect: false },
          { text: "The mirror silver was easy to spot.", incorrect: true, correction: "The silver mirror was easy to spot.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "The bright mirror was easy to spot.", incorrect: false },
          { text: "The tall mirror was easy to spot.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l1-r6",
        options: [
          { text: "The compact camera was easy to spot.", incorrect: false },
          { text: "The old camera was easy to spot.", incorrect: false },
          { text: "The expensive camera was easy to spot.", incorrect: false },
          { text: "The waterproof camera was easy to spot.", incorrect: false },
          { text: "The camera digital was easy to spot.", incorrect: true, correction: "The digital camera was easy to spot.", explanation: "The adjective describes the noun, so it comes before the noun." },
        ],
      },
      {
        id: "adjectives-adjective-basics-l1-r7",
        options: [
          { text: "The private garden was easy to spot.", incorrect: false },
          { text: "The garden spacious was easy to spot.", incorrect: true, correction: "The spacious garden was easy to spot.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "The peaceful garden was easy to spot.", incorrect: false },
          { text: "The wild garden was easy to spot.", incorrect: false },
          { text: "The botanical garden was easy to spot.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l1-r8",
        options: [
          { text: "The fast bicycle was easy to spot.", incorrect: false },
          { text: "The silver bicycle was easy to spot.", incorrect: false },
          { text: "The bicycle modern was easy to spot.", incorrect: true, correction: "The modern bicycle was easy to spot.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "The new bicycle was easy to spot.", incorrect: false },
          { text: "The rusty bicycle was easy to spot.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l1-r9",
        options: [
          { text: "The dark tower was easy to spot.", incorrect: false },
          { text: "The tower tall was easy to spot.", incorrect: true, correction: "The tall tower was easy to spot.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "The distant tower was easy to spot.", incorrect: false },
          { text: "The ancient tower was easy to spot.", incorrect: false },
          { text: "The lonely tower was easy to spot.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l1-r10",
        options: [
          { text: "The damaged compass was easy to spot.", incorrect: false },
          { text: "The golden compass was easy to spot.", incorrect: false },
          { text: "The compass tiny was easy to spot.", incorrect: true, correction: "The tiny compass was easy to spot.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "The useful compass was easy to spot.", incorrect: false },
          { text: "The reliable compass was easy to spot.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 2,
    title: "Developing",
    description: "Check adjective placement in fuller sentences.",
    items: [
      {
        id: "adjectives-adjective-basics-l2-r1",
        options: [
          { text: "During the visit, the guide pointed out the quiet museum before the group left.", incorrect: false },
          { text: "During the visit, the guide pointed out the museum empty before the group left.", incorrect: true, correction: "During the visit, the guide pointed out the empty museum before the group left.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "During the visit, the guide pointed out the famous museum before the group left.", incorrect: false },
          { text: "During the visit, the guide pointed out the spacious museum before the group left.", incorrect: false },
          { text: "During the visit, the guide pointed out the modern museum before the group left.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l2-r2",
        options: [
          { text: "Before the doors closed, the guide showed everyone the dark corridor at the entrance.", incorrect: false },
          { text: "Before the doors closed, the guide showed everyone the corridor long at the entrance.", incorrect: true, correction: "Before the doors closed, the guide showed everyone the long corridor at the entrance.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "Before the doors closed, the guide showed everyone the silent corridor at the entrance.", incorrect: false },
          { text: "Before the doors closed, the guide showed everyone the narrow corridor at the entrance.", incorrect: false },
          { text: "Before the doors closed, the guide showed everyone the empty corridor at the entrance.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l2-r3",
        options: [
          { text: "On the upper floor, visitors noticed the peaceful courtyard beside a display.", incorrect: false },
          { text: "On the upper floor, visitors noticed the muddy courtyard beside a display.", incorrect: false },
          { text: "On the upper floor, visitors noticed the enclosed courtyard beside a display.", incorrect: false },
          { text: "On the upper floor, visitors noticed the courtyard green beside a display.", incorrect: true, correction: "On the upper floor, visitors noticed the green courtyard beside a display.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "On the upper floor, visitors noticed the sunny courtyard beside a display.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l2-r4",
        options: [
          { text: "When the tour reached the main hall, the guide described the enormous portrait to the group.", incorrect: false },
          { text: "When the tour reached the main hall, the guide described the portrait vivid to the group.", incorrect: true, correction: "When the tour reached the main hall, the guide described the vivid portrait to the group.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "When the tour reached the main hall, the guide described the delicate portrait to the group.", incorrect: false },
          { text: "When the tour reached the main hall, the guide described the pale portrait to the group.", incorrect: false },
          { text: "When the tour reached the main hall, the guide described the colourful portrait to the group.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l2-r5",
        options: [
          { text: "Near the end of the tour, the students examined the velvet curtain in detail.", incorrect: false },
          { text: "Near the end of the tour, the students examined the sheer curtain in detail.", incorrect: false },
          { text: "Near the end of the tour, the students examined the blue curtain in detail.", incorrect: false },
          { text: "Near the end of the tour, the students examined the striped curtain in detail.", incorrect: false },
          { text: "Near the end of the tour, the students examined the curtain decorative in detail.", incorrect: true, correction: "Near the end of the tour, the students examined the decorative curtain in detail.", explanation: "The adjective describes the noun, so it comes before the noun." },
        ],
      },
      {
        id: "adjectives-adjective-basics-l2-r6",
        options: [
          { text: "As the group crossed the gallery, the guide pointed to the historic lighthouse on the wall.", incorrect: false },
          { text: "As the group crossed the gallery, the guide pointed to the bright lighthouse on the wall.", incorrect: false },
          { text: "As the group crossed the gallery, the guide pointed to the distant lighthouse on the wall.", incorrect: false },
          { text: "As the group crossed the gallery, the guide pointed to the lighthouse tall on the wall.", incorrect: true, correction: "As the group crossed the gallery, the guide pointed to the tall lighthouse on the wall.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "As the group crossed the gallery, the guide pointed to the white lighthouse on the wall.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l2-r7",
        options: [
          { text: "After the side room opened, everyone could see the workroom large near the entrance.", incorrect: true, correction: "After the side room opened, everyone could see the large workroom near the entrance.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "After the side room opened, everyone could see the spotless workroom near the entrance.", incorrect: false },
          { text: "After the side room opened, everyone could see the noisy workroom near the entrance.", incorrect: false },
          { text: "After the side room opened, everyone could see the spacious workroom near the entrance.", incorrect: false },
          { text: "After the side room opened, everyone could see the bright workroom near the entrance.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l2-r8",
        options: [
          { text: "At the back of the exhibition, visitors found the low archway beneath a lamp.", incorrect: false },
          { text: "At the back of the exhibition, visitors found the archway grand beneath a lamp.", incorrect: true, correction: "At the back of the exhibition, visitors found the grand archway beneath a lamp.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "At the back of the exhibition, visitors found the wide archway beneath a lamp.", incorrect: false },
          { text: "At the back of the exhibition, visitors found the ornate archway beneath a lamp.", incorrect: false },
          { text: "At the back of the exhibition, visitors found the ancient archway beneath a lamp.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l2-r9",
        options: [
          { text: "While visitors explored the gallery, a guide showed the busy market to the group.", incorrect: false },
          { text: "While visitors explored the gallery, a guide showed the market lively to the group.", incorrect: true, correction: "While visitors explored the gallery, a guide showed the lively market to the group.", explanation: "The adjective describes the noun, so it comes before the noun." },
          { text: "While visitors explored the gallery, a guide showed the noisy market to the group.", incorrect: false },
          { text: "While visitors explored the gallery, a guide showed the colourful market to the group.", incorrect: false },
          { text: "While visitors explored the gallery, a guide showed the outdoor market to the group.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l2-r10",
        options: [
          { text: "Once the tour had ended, the group took a final look at the abstract painting.", incorrect: false },
          { text: "Once the tour had ended, the group took a final look at the detailed painting.", incorrect: false },
          { text: "Once the tour had ended, the group took a final look at the famous painting.", incorrect: false },
          { text: "Once the tour had ended, the group took a final look at the tiny painting.", incorrect: false },
          { text: "Once the tour had ended, the group took a final look at the painting expensive.", incorrect: true, correction: "Once the tour had ended, the group took a final look at the expensive painting.", explanation: "The adjective describes the noun, so it comes before the noun." },
        ],
      },
    ],
  },
  {
    level: 3,
    title: "Intermediate",
    description: "Choose the adjective after a linking verb.",
    items: [
      {
        id: "adjectives-adjective-basics-l3-r1",
        options: [
          { text: "The engine seemed quiet during the inspection.", incorrect: false },
          { text: "The engine seemed noisy during the inspection.", incorrect: false },
          { text: "The engine seemed powerfully during the inspection.", incorrect: true, correction: "The engine seemed powerful during the inspection.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "The engine seemed smooth during the inspection.", incorrect: false },
          { text: "The engine seemed warm during the inspection.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l3-r2",
        options: [
          { text: "It seemed soft against the skin when we touched the fabric.", incorrect: false },
          { text: "It seemed cool against the skin when we touched the fabric.", incorrect: false },
          { text: "It seemed roughly against the skin when we touched the fabric.", incorrect: true, correction: "It seemed rough against the skin when we touched the fabric.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "It seemed fresh against the skin when we touched the fabric.", incorrect: false },
          { text: "It seemed damp against the skin when we touched the fabric.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l3-r3",
        options: [
          { text: "She thought the floor seemed warm as she walked across it.", incorrect: false },
          { text: "She thought the floor seemed dry as she walked across it.", incorrect: false },
          { text: "She thought the floor seemed rough as she walked across it.", incorrect: false },
          { text: "She thought the floor seemed unevenly as she walked across it.", incorrect: true, correction: "She thought the floor seemed uneven as she walked across it.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "She thought the floor seemed clean as she walked across it.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l3-r4",
        options: [
          { text: "They agreed that the surface seemed smooth after checking it by hand.", incorrect: false },
          { text: "They agreed that the surface seemed warm after checking it by hand.", incorrect: false },
          { text: "They agreed that the surface seemed dry after checking it by hand.", incorrect: false },
          { text: "They agreed that the surface seemed rough after checking it by hand.", incorrect: false },
          { text: "They agreed that the surface seemed cleanly after checking it by hand.", incorrect: true, correction: "They agreed that the surface seemed clean after checking it by hand.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
        ],
      },
      {
        id: "adjectives-adjective-basics-l3-r5",
        options: [
          { text: "He said the coffee seemed sweet after tasting it.", incorrect: false },
          { text: "He said the coffee seemed strong after tasting it.", incorrect: false },
          { text: "He said the coffee seemed bitterly after tasting it.", incorrect: true, correction: "He said the coffee seemed bitter after tasting it.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "He said the coffee seemed cold after tasting it.", incorrect: false },
          { text: "He said the coffee seemed fresh after tasting it.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l3-r6",
        options: [
          { text: "I thought the display seemed bright in the gallery.", incorrect: false },
          { text: "I thought the display seemed colourful in the gallery.", incorrect: false },
          { text: "I thought the display seemed clear in the gallery.", incorrect: false },
          { text: "I thought the display seemed sharply in the gallery.", incorrect: true, correction: "I thought the display seemed sharp in the gallery.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "I thought the display seemed dim in the gallery.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l3-r7",
        options: [
          { text: "We found that the weather seemed clear after the storm passed.", incorrect: false },
          { text: "We found that the weather seemed pleasantly after the storm passed.", incorrect: true, correction: "We found that the weather seemed pleasant after the storm passed.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "We found that the weather seemed mild after the storm passed.", incorrect: false },
          { text: "We found that the weather seemed calm after the storm passed.", incorrect: false },
          { text: "We found that the weather seemed cold after the storm passed.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l3-r8",
        options: [
          { text: "At first, the pavement seemed warmly after the rain.", incorrect: true, correction: "At first, the pavement seemed warm after the rain.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "At first, the pavement seemed dry after the rain.", incorrect: false },
          { text: "At first, the pavement seemed smooth after the rain.", incorrect: false },
          { text: "At first, the pavement seemed rough after the rain.", incorrect: false },
          { text: "At first, the pavement seemed clean after the rain.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l3-r9",
        options: [
          { text: "You might think the metal seemed cold to the touch.", incorrect: false },
          { text: "You might think the metal seemed bright to the touch.", incorrect: false },
          { text: "You might think the metal seemed warm to the touch.", incorrect: false },
          { text: "You might think the metal seemed rough to the touch.", incorrect: false },
          { text: "You might think the metal seemed smoothly to the touch.", incorrect: true, correction: "You might think the metal seemed smooth to the touch.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
        ],
      },
      {
        id: "adjectives-adjective-basics-l3-r10",
        options: [
          { text: "By noon, the room seemed comfortable to the visitors.", incorrect: false },
          { text: "By noon, the room seemed dark to the visitors.", incorrect: false },
          { text: "By noon, the room seemed warm to the visitors.", incorrect: false },
          { text: "By noon, the room seemed silently to the visitors.", incorrect: true, correction: "By noon, the room seemed silent to the visitors.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "By noon, the room seemed quiet to the visitors.", incorrect: false },
        ],
      },
    ],
  },
  {
    level: 4,
    title: "Advanced",
    description: "Check adjective complements in complex sentences.",
    items: [
      {
        id: "adjectives-adjective-basics-l4-r1",
        options: [
          { text: "Although the archive had seemed calm in the photograph, it seemed calm when we visited.", incorrect: false },
          { text: "Although the archive had seemed comfortable in the photograph, it seemed comfortably when we visited.", incorrect: true, correction: "Although the archive had seemed comfortable in the photograph, it seemed comfortable when we visited.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "Although the archive had seemed quiet in the photograph, it seemed quiet when we visited.", incorrect: false },
          { text: "Although the archive had seemed warm in the photograph, it seemed warm when we visited.", incorrect: false },
          { text: "Although the archive had seemed dark in the photograph, it seemed dark when we visited.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l4-r2",
        options: [
          { text: "Even though the hallway seemed bright in the photo, it looked bright in person.", incorrect: false },
          { text: "Even though the hallway seemed quiet in the photo, it looked quiet in person.", incorrect: false },
          { text: "Even though the hallway seemed safe in the photo, it looked safely in person.", incorrect: true, correction: "Even though the hallway seemed safe in the photo, it looked safe in person.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "Even though the hallway seemed dark in the photo, it looked dark in person.", incorrect: false },
          { text: "Even though the hallway seemed empty in the photo, it looked empty in person.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l4-r3",
        options: [
          { text: "While the garden had seemed beautiful in the preview, it looked beautiful in person.", incorrect: false },
          { text: "While the garden had seemed pleasant in the preview, it looked pleasant in person.", incorrect: false },
          { text: "While the garden had seemed colorful in the preview, it looked colorful in person.", incorrect: false },
          { text: "While the garden had seemed attractive in the preview, it looked attractive in person.", incorrect: false },
          { text: "While the garden had seemed shady in the preview, it looked shadily in person.", incorrect: true, correction: "While the garden had seemed shady in the preview, it looked shady in person.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
        ],
      },
      {
        id: "adjectives-adjective-basics-l4-r4",
        options: [
          { text: "The museum, which had seemed vast in the photograph, looked vastly in person.", incorrect: true, correction: "The museum, which had seemed vast in the photograph, looked vast in person.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "The museum, which had seemed grand in the photograph, looked grand in person.", incorrect: false },
          { text: "The museum, which had seemed notable in the photograph, looked notable in person.", incorrect: false },
          { text: "The museum, which had seemed remarkable in the photograph, looked remarkable in person.", incorrect: false },
          { text: "The museum, which had seemed popular in the photograph, looked popular in person.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l4-r5",
        options: [
          { text: "Since the screen had seemed bright in the photograph, we expected it to look bright in person.", incorrect: false },
          { text: "Since the screen had seemed clear in the photograph, we expected it to look clear in person.", incorrect: false },
          { text: "Since the screen had seemed dim in the photograph, we expected it to look dimly in person.", incorrect: true, correction: "Since the screen had seemed dim in the photograph, we expected it to look dim in person.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "Since the screen had seemed dark in the photograph, we expected it to look dark in person.", incorrect: false },
          { text: "Since the screen had seemed sharp in the photograph, we expected it to look sharp in person.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l4-r6",
        options: [
          { text: "After we saw the bridge in the photograph, we expected it to seem unsafe in person, and it looked unsafe when we arrived.", incorrect: false },
          { text: "After we saw the bridge in the photograph, we expected it to seem busy in person, and it looked busily when we arrived.", incorrect: true, correction: "After we saw the bridge in the photograph, we expected it to seem busy in person, and it looked busy when we arrived.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "After we saw the bridge in the photograph, we expected it to seem solid in person, and it looked solid when we arrived.", incorrect: false },
          { text: "After we saw the bridge in the photograph, we expected it to seem strong in person, and it looked strong when we arrived.", incorrect: false },
          { text: "After we saw the bridge in the photograph, we expected it to seem steep in person, and it looked steep when we arrived.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l4-r7",
        options: [
          { text: "When they visited the gallery, it seemed silent at first but remained silent during the visit.", incorrect: false },
          { text: "When they visited the gallery, it seemed peaceful at first but remained peaceful during the visit.", incorrect: false },
          { text: "When they visited the gallery, it seemed bright at first but remained brightly during the visit.", incorrect: true, correction: "When they visited the gallery, it seemed bright at first but remained bright during the visit.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "When they visited the gallery, it seemed empty at first but remained empty during the visit.", incorrect: false },
          { text: "When they visited the gallery, it seemed modern at first but remained modern during the visit.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l4-r8",
        options: [
          { text: "Despite the road appearing quiet in the photograph, it seemed quiet in person.", incorrect: false },
          { text: "Despite the road appearing dangerous in the photograph, it seemed dangerous in person.", incorrect: false },
          { text: "Despite the road appearing safe in the photograph, it seemed safe in person.", incorrect: false },
          { text: "Despite the road appearing busy in the photograph, it seemed busy in person.", incorrect: false },
          { text: "Despite the road appearing narrow in the photograph, it seemed narrowly in person.", incorrect: true, correction: "Despite the road appearing narrow in the photograph, it seemed narrow in person.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
        ],
      },
      {
        id: "adjectives-adjective-basics-l4-r9",
        options: [
          { text: "At first, the pool seemed clear on screen, but it felt clearly when we arrived.", incorrect: true, correction: "At first, the pool seemed clear on screen, but it felt clear when we arrived.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "At first, the pool seemed warm on screen, but it felt warm when we arrived.", incorrect: false },
          { text: "At first, the pool seemed deep on screen, but it felt deep when we arrived.", incorrect: false },
          { text: "At first, the pool seemed cold on screen, but it felt cold when we arrived.", incorrect: false },
          { text: "At first, the pool seemed calm on screen, but it felt calm when we arrived.", incorrect: false },
        ],
      },
      {
        id: "adjectives-adjective-basics-l4-r10",
        options: [
          { text: "By the time we entered, the theatre seemed silent from the entrance and still seemed silent inside.", incorrect: false },
          { text: "By the time we entered, the theatre seemed calm from the entrance and still seemed calm inside.", incorrect: false },
          { text: "By the time we entered, the theatre seemed dark from the entrance and still seemed dark inside.", incorrect: false },
          { text: "By the time we entered, the theatre seemed popular from the entrance and still seemed popularly inside.", incorrect: true, correction: "By the time we entered, the theatre seemed popular from the entrance and still seemed popular inside.", explanation: "After a linking verb such as seem, use an adjective to describe the subject." },
          { text: "By the time we entered, the theatre seemed noisy from the entrance and still seemed noisy inside.", incorrect: false },
        ],
      },
    ],
  },
];
