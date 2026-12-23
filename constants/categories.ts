import type { Category, SentenceCategory, WordCategory } from "@/types";

import { UI_COLORS } from "@/constants/ui";

export const WORD_GAME_ACTIVITIES = [
  {
    id: "cards",
    name: "Cards",
    description: "Word and synonym cards"
  },
  {
    id: "synonym-pair",
    name: "Synonym Pair",
    description: "Match word pairs"
  },
  {
    id: "multiple-choice",
    name: "Multiple Choice",
    description: "Pick the right answer"
  },
  {
    id: "letter-hunt",
    name: "Letter Hunt",
    description: "Find missing letters"
  },
  {
    id: "word-check",
    name: "Word Check",
    description: "Verify word pairs"
  },
  {
    id: "unscramble",
    name: "Unscramble",
    description: "Arrange letters correctly"
  }
] as const;

function createTopicActivities(categoryId: string, topicId: string) {
  return WORD_GAME_ACTIVITIES.map((activity) => {
    if (activity.id === 'cards') {
      return {
        ...activity,
        href: `/words/${categoryId}/${topicId}/[subcategoryId]/cards`
      };
    }
    return {
      ...activity,
      href: `/words#${categoryId}-${topicId}-${activity.id}`
    };
  });
}

export const CATS: WordCategory[] = [
  {
    id: "basic-advanced",
    name: "Basic -> Advanced",
    description: "Upgrade everyday words",
    icon: "TrendingUp",
    color: UI_COLORS.cyan,
    section: "words",
    href: "/words#basic-advanced",
    access: "free",
    isFree: true,
    order: 1,
    topics: [
      {
        id: "people",
        name: "People",
        description: "Advanced vocabulary for describing people||100 words",
        access: "free",
        isFree: true,
        subcategories: [
          { id: "appearance", name: "Appearance", description: "Physical appearance vocabulary||10 words", color: "#3b82f6" },
          { id: "thinking", name: "Thinking", description: "Thought processes vocabulary||10 words", color: "#10b981" },
          { id: "emotions", name: "Emotions", description: "Feelings and emotions vocabulary||10 words", color: "#f59e0b" },
          { id: "relationships", name: "Relationships", description: "Social relationships vocabulary||10 words", color: "#8b5cf6" },
          { id: "actions", name: "Actions", description: "People actions and behavior||10 words", color: "#ec4899" },
          { id: "speech", name: "Speech", description: "Speaking and communication||10 words", color: "#06b6d4" },
          { id: "personality", name: "Personality", description: "Character traits vocabulary||10 words", color: "#f97316" },
          { id: "social", name: "Social", description: "Social interactions vocabulary||10 words", color: "#84cc16" },
          { id: "energy", name: "Energy", description: "Energy levels and states||10 words", color: "#14b8a6" },
          { id: "identity", name: "Identity", description: "Personal identity vocabulary||10 words", color: "#6366f1" }
        ]
      },
      {
        id: "world",
        name: "World",
        description: "Global and cultural vocabulary||100 words",
        access: "free",
        isFree: true,
        subcategories: [
          { id: "home", name: "Home", description: "House and living space||10 words", color: "#3b82f6" },
          { id: "neighbourhood", name: "Neighbourhood", description: "Local area vocabulary||10 words", color: "#10b981" },
          { id: "nature", name: "Nature", description: "Natural environment vocabulary||10 words", color: "#f59e0b" },
          { id: "weather", name: "Weather", description: "Weather and climate||10 words", color: "#8b5cf6" },
          { id: "travel", name: "Travel", description: "Travel and transportation||10 words", color: "#ec4899" },
          { id: "architecture", name: "Architecture", description: "Buildings and structures||10 words", color: "#06b6d4" },
          { id: "objects", name: "Objects", description: "Everyday objects||10 words", color: "#f97316" },
          { id: "materials", name: "Materials", description: "Materials and substances||10 words", color: "#84cc16" },
          { id: "space", name: "Space", description: "Space and astronomy||10 words", color: "#14b8a6" },
          { id: "atmosphere", name: "Atmosphere", description: "Atmosphere and environment||10 words", color: "#6366f1" }
        ]
      },
      {
        id: "digital",
        name: "Digital",
        description: "Modern technology and internet vocabulary||100 words",
        access: "free",
        isFree: true,
        subcategories: [
          { id: "devices", name: "Devices", description: "Electronic devices||10 words", color: "#3b82f6" },
          { id: "internet", name: "Internet", description: "Internet and web||10 words", color: "#10b981" },
          { id: "social-media", name: "Social Media", description: "Social platforms vocabulary||10 words", color: "#f59e0b" },
          { id: "startup", name: "Startup", description: "Startup and business||10 words", color: "#8b5cf6" },
          { id: "communication", name: "Communication", description: "Digital communication||10 words", color: "#ec4899" },
          { id: "data", name: "Data", description: "Data and information||10 words", color: "#06b6d4" },
          { id: "security", name: "Security", description: "Digital security||10 words", color: "#f97316" },
          { id: "automation", name: "Automation", description: "Automation and AI||10 words", color: "#84cc16" },
          { id: "trends", name: "Trends", description: "Digital trends||10 words", color: "#14b8a6" },
          { id: "work-tools", name: "Work Tools", description: "Digital work tools||10 words", color: "#6366f1" }
        ]
      },
      {
        id: "life",
        name: "Life",
        description: "Everyday life and experiences vocabulary||100 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "food", name: "Food", description: "Food and meals||10 words", color: "#3b82f6" },
          { id: "drinks", name: "Drinks", description: "Beverages vocabulary||10 words", color: "#10b981" },
          { id: "cooking", name: "Cooking", description: "Cooking and kitchen||10 words", color: "#f59e0b" },
          { id: "restaurant", name: "Restaurant", description: "Dining out vocabulary||10 words", color: "#8b5cf6" },
          { id: "hobbies", name: "Hobbies", description: "Hobbies and interests||10 words", color: "#ec4899" },
          { id: "sports", name: "Sports", description: "Sports and fitness||10 words", color: "#06b6d4" },
          { id: "routine", name: "Routine", description: "Daily routines||10 words", color: "#f97316" },
          { id: "beauty", name: "Beauty", description: "Beauty and care||10 words", color: "#84cc16" },
          { id: "health", name: "Health", description: "Health and wellness||10 words", color: "#14b8a6" },
          { id: "shopping", name: "Shopping", description: "Shopping and retail||10 words", color: "#6366f1" }
        ]
      },
      {
        id: "mind",
        name: "Mind",
        description: "Thinking and mental processes vocabulary||100 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "logic", name: "Logic", description: "Logical thinking||10 words", color: "#3b82f6" },
          { id: "learning", name: "Learning", description: "Learning processes||10 words", color: "#10b981" },
          { id: "problem-solving", name: "Problem Solving", description: "Solving problems||10 words", color: "#f59e0b" },
          { id: "creativity", name: "Creativity", description: "Creative thinking||10 words", color: "#8b5cf6" },
          { id: "focus", name: "Focus", description: "Concentration and attention||10 words", color: "#ec4899" },
          { id: "planning", name: "Planning", description: "Planning and organizing||10 words", color: "#06b6d4" },
          { id: "habits", name: "Habits", description: "Habits and behavior||10 words", color: "#f97316" },
          { id: "growth", name: "Growth", description: "Personal growth||10 words", color: "#84cc16" },
          { id: "leadership", name: "Leadership", description: "Leadership skills||10 words", color: "#14b8a6" },
          { id: "philosophy", name: "Philosophy", description: "Philosophical concepts||10 words", color: "#6366f1" }
        ]
      }
    ]
  },
  {
    id: "pronounce",
    name: "Pronounce",
    description: "Sounds and stress patterns",
    icon: "Mic",
    color: UI_COLORS.pink,
    section: "words",
    href: "/words#pronounce",
    access: "free",
    isFree: true,
    order: 2,
    topics: [
      {
        id: "dont-pronounce",
        name: "Don't pronounce",
        description: "Silent letters and tricky sounds||100 words",
        href: "/words/pronounce/dont-pronounce",
        access: "free",
        isFree: true
      },
      {
        id: "pronunciation",
        name: "Pronunciation",
        description: "Tricky spoken English patterns||100 words",
        href: "/words/pronounce/pronunciation",
        access: "free",
        isFree: true
      }
    ]
  },
  {
    id: "antonyms",
    name: "Antonyms",
    description: "Opposite meanings",
    icon: "ArrowLeftRight",
    color: UI_COLORS.purple,
    section: "words",
    href: "/words#antonyms",
    access: "free",
    isFree: true,
    order: 3,
    topics: [
      {
        id: "character",
        name: "Opposites in character",
        description: "Brave/cowardly, honest/dishonest||60 words",
        access: "free",
        isFree: true,
        subcategories: [
          { id: "courage", name: "Courage", description: "Brave vs cowardly||10 words" },
          { id: "honesty", name: "Honesty", description: "Honest vs dishonest||10 words" },
          { id: "kindness", name: "Kindness", description: "Kind vs cruel||10 words" },
          { id: "ambition", name: "Ambition", description: "Ambitious vs lazy||10 words" },
          { id: "social-nature", name: "Social Nature", description: "Outgoing vs withdrawn||10 words" },
          { id: "attitude", name: "Attitude", description: "Optimistic vs pessimistic||10 words" }
        ]
      },
      {
        id: "state",
        name: "Opposites in state",
        description: "Awake/asleep, hungry/full||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "consciousness", name: "Consciousness", description: "Awake vs asleep||10 words" },
          { id: "hunger", name: "Hunger & Thirst", description: "Hungry vs full||10 words" },
          { id: "health-state", name: "Health", description: "Healthy vs ill||10 words" },
          { id: "mood", name: "Mood", description: "Happy vs miserable||10 words" },
          { id: "comfort", name: "Comfort", description: "Safe vs threatened||10 words" },
          { id: "activity-level", name: "Activity Level", description: "Active vs inactive||10 words" }
        ]
      },
      {
        id: "action",
        name: "Opposites in action",
        description: "Build/destroy, push/pull||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "creation", name: "Creation", description: "Build vs demolish||10 words" },
          { id: "movement", name: "Movement", description: "Push vs pull||10 words" },
          { id: "communication", name: "Communication", description: "Speak vs stay silent||10 words" },
          { id: "work", name: "Work", description: "Start vs finish||10 words" },
          { id: "learning", name: "Learning", description: "Learn vs forget||10 words" },
          { id: "social", name: "Social", description: "Help vs hinder||10 words" }
        ]
      },
      {
        id: "feeling",
        name: "Opposites in feeling",
        description: "Love/hate, joy/sadness||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "love-hate", name: "Love-Hate", description: "Love vs hate||10 words" },
          { id: "joy-sadness", name: "Joy-Sadness", description: "Joy vs grief||10 words" },
          { id: "hope-fear", name: "Hope-Fear", description: "Hope vs dread||10 words" },
          { id: "pride-shame", name: "Pride-Shame", description: "Pride vs shame||10 words" },
          { id: "calm-stress", name: "Calm-Stress", description: "Calm vs tense||10 words" },
          { id: "gratitude-resentment", name: "Gratitude-Resentment", description: "Grateful vs resentful||10 words" }
        ]
      }
    ]
  },
  {
    id: "rude-polite",
    name: "Rude -> Polite",
    description: "Sound more respectful",
    icon: "ShieldAlert",
    color: UI_COLORS.pink,
    section: "words",
    href: "/words#rude-polite",
    access: "premium",
    isFree: false,
    order: 4,
    topics: [
      {
        id: "at-work",
        name: "At work",
        description: "Professional communication||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "requests", name: "Requests", description: "Demand vs request||10 words" },
          { id: "disagreement", name: "Disagreement", description: "Wrong vs inaccurate||10 words" },
          { id: "feedback", name: "Feedback", description: "Blunt vs tactful||10 words" },
          { id: "meetings", name: "Meetings", description: "Boring vs unproductive||10 words" },
          { id: "tone", name: "Tone", description: "Rude vs professional||10 words" },
          { id: "apology", name: "Apology", description: "My bad vs I apologize||10 words" }
        ]
      },
      {
        id: "with-strangers",
        name: "With strangers",
        description: "Polite ways to approach people||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "greetings", name: "Greetings", description: "Hey vs excuse me||10 words" },
          { id: "asking-help", name: "Asking Help", description: "Help me vs could you assist||10 words" },
          { id: "interrupting", name: "Interrupting", description: "Wait vs one moment||10 words" },
          { id: "declining", name: "Declining", description: "No vs I am afraid not||10 words" },
          { id: "complaining", name: "Complaining", description: "This sucks vs unsatisfactory||10 words" },
          { id: "thanking", name: "Thanking", description: "Thanks vs I am grateful||10 words" }
        ]
      },
      {
        id: "in-conflict",
        name: "In conflict",
        description: "Disagree respectfully||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "disagreeing", name: "Disagreeing", description: "Wrong vs mistaken||10 words" },
          { id: "blaming", name: "Blaming", description: "Blame vs address||10 words" },
          { id: "demanding", name: "Demanding", description: "Must vs essential||10 words" },
          { id: "reacting", name: "Reacting", description: "Furious vs deeply concerned||10 words" },
          { id: "tone", name: "Tone", description: "Aggressive vs firm||10 words" },
          { id: "resolving", name: "Resolving", description: "Give up vs compromise||10 words" }
        ]
      },
      {
        id: "online-texting",
        name: "Online & texting",
        description: "Digital politeness||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "messaging", name: "Messaging", description: "K vs understood||10 words" },
          { id: "reactions", name: "Reactions", description: "Lol vs that is amusing||10 words" },
          { id: "requests", name: "Requests", description: "Send it vs please forward||10 words" },
          { id: "tone", name: "Tone", description: "Whatever vs noted||10 words" },
          { id: "disagreeing", name: "Disagreeing", description: "No vs I disagree||10 words" },
          { id: "signing-off", name: "Signing Off", description: "Bye vs best regards||10 words" }
        ]
      }
    ]
  },
  {
    id: "formal-informal",
    name: "Formal -> Informal",
    description: "Know when to use which",
    icon: "Shirt",
    color: UI_COLORS.cyan,
    section: "words",
    href: "/words#formal-informal",
    access: "premium",
    isFree: false,
    order: 5,
    topics: [
      {
        id: "emails-messages",
        name: "Emails & messages",
        description: "Written communication||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "greetings", name: "Greetings", description: "Hey vs dear||10 words" },
          { id: "closings", name: "Closings", description: "Bye vs best regards||10 words" },
          { id: "requests", name: "Requests", description: "Can you vs could you kindly||10 words" },
          { id: "apologies", name: "Apologies", description: "Sorry vs I apologize||10 words" },
          { id: "updates", name: "Updates", description: "FYI vs please note||10 words" },
          { id: "attachments", name: "Attachments", description: "See attached vs please find enclosed||10 words" }
        ]
      },
      {
        id: "meetings-presentations",
        name: "Meetings & presentations",
        description: "Professional speaking||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "opening", name: "Opening", description: "Let us start vs shall we begin||10 words" },
          { id: "agreeing", name: "Agreeing", description: "Yeah vs I concur||10 words" },
          { id: "disagreeing", name: "Disagreeing", description: "I think vs in my view||10 words" },
          { id: "summarizing", name: "Summarizing", description: "So basically vs in summary||10 words" },
          { id: "asking", name: "Asking", description: "Any questions vs are there queries||10 words" },
          { id: "closing", name: "Closing", description: "That is it vs that concludes||10 words" }
        ]
      },
      {
        id: "everyday-conversation",
        name: "Everyday conversation",
        description: "Casual vs formal talk||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "greetings", name: "Greetings", description: "Hey vs hello||10 words" },
          { id: "farewells", name: "Farewells", description: "Bye vs farewell||10 words" },
          { id: "reactions", name: "Reactions", description: "Wow vs remarkable||10 words" },
          { id: "agreement", name: "Agreement", description: "Yeah vs certainly||10 words" },
          { id: "refusal", name: "Refusal", description: "Nope vs I decline||10 words" },
          { id: "small-talk", name: "Small Talk", description: "Wanna vs would like to||10 words" }
        ]
      },
      {
        id: "written-documents",
        name: "Written documents",
        description: "Reports, essays, papers||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "verbs", name: "Verbs", description: "Use vs utilize||10 words" },
          { id: "nouns", name: "Nouns", description: "Problem vs issue||10 words" },
          { id: "connectors", name: "Connectors", description: "But vs however||10 words" },
          { id: "hedging", name: "Hedging", description: "Maybe vs potentially||10 words" },
          { id: "emphasis", name: "Emphasis", description: "Very vs significantly||10 words" },
          { id: "conclusions", name: "Conclusions", description: "In the end vs in conclusion||10 words" }
        ]
      }
    ]
  },
  {
    id: "time-words",
    name: "Time words",
    description: "Express time like a native",
    icon: "Clock3",
    color: UI_COLORS.yellow,
    section: "words",
    href: "/words#time-words",
    access: "premium",
    isFree: false,
    order: 6,
    topics: [
      {
        id: "past-memory",
        name: "Past & memory",
        description: "Remembering and past events||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "recently", name: "Recently", description: "Just now vs moments ago||10 words" },
          { id: "long-ago", name: "Long Ago", description: "Long ago vs formerly||10 words" },
          { id: "sequence", name: "Sequence", description: "First vs initially||10 words" },
          { id: "duration", name: "Duration", description: "For a while vs for some time||10 words" },
          { id: "frequency", name: "Frequency", description: "Often vs frequently||10 words" },
          { id: "memory", name: "Memory", description: "Remember vs recall||10 words" }
        ]
      },
      {
        id: "present-now",
        name: "Present & now",
        description: "Current moment and immediate actions||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "right-now", name: "Right Now", description: "Now vs currently||10 words" },
          { id: "ongoing", name: "Ongoing", description: "In progress vs underway||10 words" },
          { id: "current", name: "Current", description: "These days vs nowadays||10 words" },
          { id: "immediate", name: "Immediate", description: "Fast vs promptly||10 words" },
          { id: "simultaneous", name: "Simultaneous", description: "At the same time vs simultaneously||10 words" },
          { id: "temporary", name: "Temporary", description: "For now vs temporarily||10 words" }
        ]
      },
      {
        id: "future-plans",
        name: "Future & plans",
        description: "Upcoming events and intentions||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "soon", name: "Soon", description: "Soon vs shortly||10 words" },
          { id: "planning", name: "Planning", description: "Plan to vs intend to||10 words" },
          { id: "prediction", name: "Prediction", description: "Will vs shall||10 words" },
          { id: "intention", name: "Intention", description: "Mean to vs intend to||10 words" },
          { id: "deadline", name: "Deadline", description: "Due date vs deadline||10 words" },
          { id: "uncertainty", name: "Uncertainty", description: "Maybe vs potentially||10 words" }
        ]
      },
      {
        id: "duration-frequency",
        name: "Duration & frequency",
        description: "How long and how often||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "always-never", name: "Always-Never", description: "Always vs consistently||10 words" },
          { id: "often-rarely", name: "Often-Rarely", description: "Often vs frequently||10 words" },
          { id: "long-short", name: "Long-Short", description: "Long vs extended||10 words" },
          { id: "regular-irregular", name: "Regular-Irregular", description: "Regular vs consistent||10 words" },
          { id: "brief", name: "Brief", description: "Quick vs fleeting||10 words" },
          { id: "permanent", name: "Permanent", description: "Forever vs permanently||10 words" }
        ]
      }
    ]
  },
  {
    id: "slang",
    name: "Slang",
    description: "Modern texting language",
    icon: "MessageSquareMore",
    color: UI_COLORS.purple,
    section: "words",
    href: "/words#slang",
    access: "premium",
    isFree: false,
    order: 7,
    topics: [
      {
        id: "gen-z-slang",
        name: "Gen Z slang",
        description: "Modern youth language and expressions||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "approval", name: "Approval", description: "Slay vs excel||10 words" },
          { id: "disapproval", name: "Disapproval", description: "Cringe vs embarrassing||10 words" },
          { id: "people", name: "People", description: "Bestie vs best friend||10 words" },
          { id: "situations", name: "Situations", description: "No cap vs honestly||10 words" },
          { id: "reactions", name: "Reactions", description: "Shook vs shocked||10 words" },
          { id: "internet", name: "Internet", description: "Vibe vs atmosphere||10 words" }
        ]
      },
      {
        id: "internet-social-media",
        name: "Internet & social media",
        description: "Online communication||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "reactions", name: "Reactions", description: "LOL vs laughing||10 words" },
          { id: "content", name: "Content", description: "Post vs publication||10 words" },
          { id: "people", name: "People", description: "Influencer vs content creator||10 words" },
          { id: "actions", name: "Actions", description: "DM vs message||10 words" },
          { id: "status", name: "Status", description: "Viral vs trending||10 words" },
          { id: "trends", name: "Trends", description: "Challenge vs viral trend||10 words" }
        ]
      },
      {
        id: "emotions-reactions",
        name: "Emotions & reactions",
        description: "Express feelings online||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "positive", name: "Positive", description: "Hyped vs excited||10 words" },
          { id: "negative", name: "Negative", description: "Salty vs bitter||10 words" },
          { id: "surprise", name: "Surprise", description: "Shook vs shocked||10 words" },
          { id: "intensity", name: "Intensity", description: "Dead vs exhausted||10 words" },
          { id: "social", name: "Social", description: "Awkward vs uncomfortable||10 words" },
          { id: "online", name: "Online", description: "Salty vs hostile||10 words" }
        ]
      },
      {
        id: "street-urban",
        name: "Street & urban",
        description: "City language and culture||60 words",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "people", name: "People", description: "Homie vs friend||10 words" },
          { id: "money", name: "Money", description: "Bread vs money||10 words" },
          { id: "actions", name: "Actions", description: "Flex vs show off||10 words" },
          { id: "places", name: "Places", description: "Hood vs neighborhood||10 words" },
          { id: "approval", name: "Approval", description: "Dope vs impressive||10 words" },
          { id: "conflict", name: "Conflict", description: "Beef vs conflict||10 words" }
        ]
      }
    ]
  }
];

export const IDIOM_CATS: Category[] = [
  {
    id: "food",
    name: "Food idioms",
    description: "Everyday food expressions",
    icon: "Pizza",
    color: UI_COLORS.yellow,
    section: "idioms",
    href: "/idioms/food",
    access: "free",
    isFree: true,
    order: 1
  },
  {
    id: "weather",
    name: "Weather idioms",
    description: "Storms, sunshine, and sayings",
    icon: "CloudSun",
    color: UI_COLORS.cyan,
    section: "idioms",
    href: "/idioms/weather",
    access: "free",
    isFree: true,
    order: 2
  },
  {
    id: "emotional",
    name: "Emotional idioms",
    description: "Feelings and reactions",
    icon: "Drama",
    color: UI_COLORS.pink,
    section: "idioms",
    href: "/idioms/emotional",
    access: "premium",
    isFree: false,
    order: 3
  },
  {
    id: "body",
    name: "Body parts idioms",
    description: "Body-based expressions",
    icon: "Dumbbell",
    color: UI_COLORS.purple,
    section: "idioms",
    href: "/idioms/body",
    access: "premium",
    isFree: false,
    order: 4
  },
  {
    id: "animal",
    name: "Animal idioms",
    description: "Animal-based sayings",
    icon: "PawPrint",
    color: UI_COLORS.yellow,
    section: "idioms",
    href: "/idioms/animal",
    access: "premium",
    isFree: false,
    order: 5
  },
  {
    id: "business",
    name: "Business idioms",
    description: "Office and work expressions",
    icon: "BriefcaseBusiness",
    color: UI_COLORS.cyan,
    section: "idioms",
    href: "/idioms/business",
    access: "premium",
    isFree: false,
    order: 6
  },
  {
    id: "slang-idioms",
    name: "Slang idioms",
    description: "Casual native phrases",
    icon: "Laugh",
    color: UI_COLORS.pink,
    section: "idioms",
    href: "/idioms/slang-idioms",
    access: "premium",
    isFree: false,
    order: 7
  }
];

export const PHRASAL_VERBS_CAT: SentenceCategory = {
  id: "phrasal-verbs",
  name: "Phrasal verbs",
  description: "Natural verb combinations",
  icon: "Rocket",
  color: UI_COLORS.pink,
  section: "sentences",
  href: "/phrasal-verbs",
  access: "free",
  isFree: true,
  order: 2,
  level: "B2",
  topics: [
    {
      id: "work-career",
      name: "Work & Career",
      description: "Professional phrasal verbs for workplace||60 words",
      access: "free",
      isFree: true,
      subcategories: [
        { id: "getting_started", name: "Getting started", description: "Beginning work and projects||10 words" },
        { id: "daily_tasks", name: "Daily tasks", description: "Routine work activities||10 words" },
        { id: "communication", name: "Communication", description: "Workplace interactions||10 words" },
        { id: "problems", name: "Problems", description: "Dealing with issues||10 words" },
        { id: "progress", name: "Progress", description: "Career advancement||10 words" },
        { id: "leaving", name: "Leaving", description: "Exiting jobs and projects||10 words" }
      ]
    },
    {
      id: "relationships-social",
      name: "Relationships & Social",
      description: "Phrasal verbs for social interactions||60 words",
      access: "free",
      isFree: true,
      subcategories: [
        { id: "meeting_people", name: "Meeting people", description: "Making new connections||10 words" },
        { id: "friendship", name: "Friendship", description: "Building relationships||10 words" },
        { id: "conflict", name: "Conflict", description: "Handling disagreements||10 words" },
        { id: "romance", name: "Romance", description: "Dating and romantic relationships||10 words" },
        { id: "family", name: "Family", description: "Family interactions||10 words" },
        { id: "community", name: "Community", description: "Social groups and activities||10 words" }
      ]
    },
    {
      id: "mind-emotions",
      name: "Mind & Emotions",
      description: "Phrasal verbs for feelings and thoughts||60 words",
      access: "premium",
      isFree: false,
      subcategories: [
        { id: "feeling_good", name: "Feeling good", description: "Positive emotions||10 words" },
        { id: "feeling_bad", name: "Feeling bad", description: "Negative emotions||10 words" },
        { id: "thinking", name: "Thinking", description: "Mental processes||10 words" },
        { id: "decision_making", name: "Decision making", description: "Making choices||10 words" },
        { id: "stress", name: "Stress", description: "Pressure and tension||10 words" },
        { id: "motivation", name: "Motivation", description: "Drive and inspiration||10 words" }
      ]
    },
    {
      id: "daily-life",
      name: "Daily Life",
      description: "Everyday phrasal verbs||60 words",
      access: "premium",
      isFree: false,
      subcategories: [
        { id: "morning_routine", name: "Morning routine", description: "Starting the day||10 words" },
        { id: "money", name: "Money", description: "Financial matters||10 words" },
        { id: "travel", name: "Travel", description: "Journeys and transportation||10 words" },
        { id: "health", name: "Health", description: "Wellness and illness||10 words" },
        { id: "home", name: "Home", description: "House and living||10 words" },
        { id: "technology", name: "Technology", description: "Digital life||10 words" }
      ]
    }
  ]
};

export const SENT_CATS: SentenceCategory[] = [
  {
    id: "a1-c2",
    name: "A1 to C2",
    description: "Sentence patterns from beginner to advanced",
    icon: "BookOpenText",
    color: UI_COLORS.yellow,
    section: "sentences",
    href: "/sentences/a1-c2",
    access: "free",
    isFree: true,
    order: 1,
    level: "A2",
    topics: [
      {
        id: "phrases",
        name: "Phrases",
        description: "Practice sentence patterns",
        access: "free",
        isFree: true,
        subcategories: [
          { id: "all-phrases", name: "All Phrases", description: "Complete phrase collection" }
        ]
      },
      {
        id: "error-hunt",
        name: "Error Hunt",
        description: "Find mistakes in sentences",
        access: "free",
        isFree: true,
        subcategories: [
          { id: "basic-errors", name: "Basic Errors", description: "Common mistakes" }
        ]
      },
      {
        id: "pairs",
        name: "Pairs",
        description: "Match sentence elements",
        access: "free",
        isFree: true,
        subcategories: [
          { id: "sentence-pairs", name: "Sentence Pairs", description: "Matching practice" }
        ]
      },
      {
        id: "level-match",
        name: "Level Match",
        description: "Match levels to sentences",
        access: "free",
        isFree: true,
        subcategories: [
          { id: "progression-match", name: "Progression Match", description: "Level matching game" }
        ]
      }
    ]
  },
  {
    id: "everyday-situations",
    name: "Everyday Situations",
    description: "Master real-life English dialogues",
    icon: "Users",
    color: UI_COLORS.cyan,
    section: "sentences",
    href: "/sentences#everyday-situations",
    access: "free",
    isFree: true,
    order: 2,
    level: "B1",
    topics: [
      {
        id: "dining-out",
        name: "Dining Out",
        description: "Restaurant phrases: table requests, allergies, separate bills, ordering & recommendations",
        access: "free",
        isFree: true,
        subcategories: [
          { id: "table-requests", name: "Table Requests", description: "How to ask for a table by the window" },
          { id: "allergies", name: "Allergies", description: "How to inform about food allergies" },
          { id: "separate-bills", name: "Separate Bills", description: "How to ask for separate checks" },
          { id: "ordering-recommendations", name: "Ordering & Recommendations", description: "How to order food and ask for recommendations" }
        ]
      },
      {
        id: "travel-airport",
        name: "Travel & Airport",
        description: "Check-in, security, flight delays, gate information",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "check-in", name: "Check-in", description: "Flight registration process" },
          { id: "security", name: "Security", description: "Going through security screening" },
          { id: "flight-delays", name: "Flight Delays", description: "Asking about delayed flights" },
          { id: "gate-info", name: "Gate Information", description: "Finding your departure gate" }
        ]
      },
      {
        id: "shopping-prices",
        name: "Shopping & Prices",
        description: "Store conversations: sizes, prices, returns, discounts & promos",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "sizes", name: "Sizes", description: "Asking about clothing sizes" },
          { id: "prices", name: "Prices", description: "Clarifying product prices" },
          { id: "returns", name: "Returns", description: "Return and exchange policies" },
          { id: "discounts-promo", name: "Discounts & Promo", description: "How to clarify discount and promo details" }
        ]
      },
      {
        id: "hotel-accommodation",
        name: "Hotel & Accommodation",
        description: "Check-in/out, room requests, complaints, services & amenities",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "checkin-out", name: "Check-in/out", description: "Hotel arrival and departure" },
          { id: "room-requests", name: "Room Requests", description: "Towel changes, extra amenities" },
          { id: "complaints", name: "Complaints", description: "AC/Wi-Fi issues and room problems" },
          { id: "amenities-services", name: "Amenities & Services", description: "Inquiring about breakfast, pool, or gym" }
        ]
      },
      {
        id: "directions-transport",
        name: "Directions & Transport",
        description: "Asking for directions, public transport, taxi, car rentals",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "asking-directions", name: "Asking Directions", description: "How to ask for directions" },
          { id: "public-transport", name: "Public Transport", description: "Metro/bus tickets and routes" },
          { id: "taxi", name: "Taxi", description: "Calling a taxi and trip costs" },
          { id: "car-rental", name: "Car Rental", description: "Renting a vehicle and selecting insurance" }
        ]
      },
      {
        id: "health-pharmacy",
        name: "Health & Pharmacy",
        description: "Describing symptoms, buying medicine, doctor visits, first aid",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "symptoms", name: "Symptoms", description: "Describing headache or cold symptoms" },
          { id: "pharmacy", name: "Pharmacy", description: "Buying medicine without prescription" },
          { id: "doctor-appointment", name: "Doctor's Appointment", description: "Booking a visit and confirming coverage" },
          { id: "first-aid", name: "First Aid", description: "Requesting urgent care or medical kits" }
        ]
      },
      {
        id: "socializing-smalltalk",
        name: "Socializing & Small Talk",
        description: "Conversation starters, small talk, plans & invites, hobbies",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "conversation-starters", name: "Conversation Starters", description: "Polite phrases to begin talking" },
          { id: "small-talk", name: "Small Talk", description: "Weather, hobbies, and work topics" },
          { id: "invitations-plans", name: "Plans & Invites", description: "Suggesting coffee, accepting or refusing" },
          { id: "hobbies-interests", name: "Hobbies & Interests", description: "Sharing passions, books, and movies" }
        ]
      },
      {
        id: "bank-money",
        name: "At the Bank & Money",
        description: "Cash withdrawal, currency exchange, card issues, opening accounts",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "cash-withdrawal", name: "Cash Withdrawal", description: "Getting cash from ATM/bank" },
          { id: "currency-exchange", name: "Currency Exchange", description: "Exchanging money" },
          { id: "card-issues", name: "Card Issues", description: "Blocked card and transaction problems" },
          { id: "opening-account", name: "Opening an Account", description: "Applying for debit/savings accounts" }
        ]
      },
      {
        id: "work-office",
        name: "Work & Office",
        description: "Meetings, requests, deadlines, interviews & pitching",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "meetings", name: "Meetings", description: "Scheduling and arranging meetings" },
          { id: "requests", name: "Requests", description: "Polite requests for help or files" },
          { id: "deadlines", name: "Deadlines", description: "Clarifying project deadlines and schedules" },
          { id: "interviews-pitching", name: "Interviews & Pitching", description: "Describing qualifications and salary" }
        ]
      },
      {
        id: "emergency-situations",
        name: "Emergency Situations",
        description: "Calling for help, reporting theft, emergency services, lost & found",
        access: "premium",
        isFree: false,
        subcategories: [
          { id: "calling-help", name: "Calling for Help", description: "How to call for urgent assistance" },
          { id: "reporting-theft", name: "Reporting Theft", description: "Reporting stolen passport or bags" },
          { id: "emergency-services", name: "Emergency Services", description: "Calling police or medical dispatch" },
          { id: "lost-found", name: "Lost & Found", description: "Inquiring about lost items or luggage" }
        ]
      }
    ]
  },
  {
    id: "slang-modern-english",
    name: "Slang / Modern English",
    description: "Coming Soon",
    icon: "Sparkles",
    color: UI_COLORS.purple,
    section: "sentences",
    href: "/sentences#slang-modern-english",
    access: "premium",
    isFree: false,
    order: 3
  }
];

export const ALL_SENTENCE_CATS: SentenceCategory[] = [...SENT_CATS, PHRASAL_VERBS_CAT];

export const GRAMMAR_CATS: Category[] = [
  {
    id: "articles",
    name: "Articles",
    description: "a, an, the and zero article",
    icon: "FileText",
    color: UI_COLORS.cyan,
    section: "grammar",
    href: "/grammar/articles",
    access: "free",
    isFree: true,
    order: 1
  },
  {
    id: "adjective-order",
    name: "Adjective Order",
    description: "opinion, size, age, shape, colour...",
    icon: "Layers",
    color: UI_COLORS.purple,
    section: "grammar",
    href: "/grammar/adjective-order",
    access: "free",
    isFree: true,
    order: 2
  },
  {
    id: "word-order",
    name: "Word Order",
    description: "SVO, manner, place, time & questions",
    icon: "ListOrdered",
    color: UI_COLORS.cyan,
    section: "grammar",
    href: "/grammar/word-order",
    access: "free",
    isFree: true,
    order: 3
  },
  {
    id: "prepositions",
    name: "Prepositions",
    description: "in, on, at and dependent prepositions",
    icon: "Compass",
    color: UI_COLORS.yellow,
    section: "grammar",
    href: "#",
    access: "free",
    isFree: true,
    order: 4,
    badge: "Coming Soon"
  },
  {
    id: "irregular-verbs",
    name: "Irregular Verbs",
    description: "V1, V2, V3 forms and usage",
    icon: "Zap",
    color: UI_COLORS.purple,
    section: "grammar",
    href: "#",
    access: "free",
    isFree: true,
    order: 5,
    badge: "Coming Soon"
  }
];

export const GAME_CATS: Category[] = [
  {
    id: "wordle",
    name: "Wordle",
    description: "Guess the hidden word",
    icon: "Hash",
    color: UI_COLORS.cyan,
    section: "games",
    href: "/games/wordle",
    access: "free",
    isFree: true,
    order: 1
  },
  {
    id: "wordsearch",
    name: "Wordsearch",
    description: "Find hidden words in the letter grid",
    icon: "Search",
    color: "#34D399",
    section: "games",
    href: "/games/wordsearch",
    access: "free",
    isFree: true,
    order: 2
  },
  {
    id: "word-dive",
    name: "Word Dive",
    description: "Dive into English vocabulary clues",
    icon: "Waves",
    color: UI_COLORS.yellow,
    section: "games",
    href: "/games/word-dive",
    access: "free",
    isFree: true,
    order: 3
  },
  {
    id: "memory",
    name: "Memory",
    description: "Match vocabulary pairs",
    icon: "Brain",
    color: UI_COLORS.pink,
    section: "games",
    href: "/games/memory",
    access: "free",
    isFree: true,
    order: 4
  },
  {
    id: "negotiation",
    name: "Negotiation",
    description: "Branching dialogue quests",
    icon: "Handshake",
    color: UI_COLORS.yellow,
    section: "games",
    href: "/games/negotiation",
    access: "premium",
    isFree: false,
    order: 5
  }
];
