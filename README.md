# Eng Tobe SaaS

Modern English learning platform built with Next.js 14 (App Router), featuring interactive grammar, vocabulary, sentences, idioms, personal dictionary tools, educational games, spaced repetition, and subscription billing.

## Features

### Learning Sections
- **Words** — Vocabulary building across 8 categories (Pronounce, Basic→Advanced, Synonyms, Antonyms, Formal→Informal, Rude→Polite, Time Words, Slang)
- **Sentences** — Sentence construction from A1 to C2 levels, Everyday Situations, and Error Hunt
- **Phrasal Verbs** — Dedicated phrasal verbs practice across Work & Career, Relationships & Social, Mind & Emotions, and Daily Life
- **Idioms** — 7 idiom categories (Food, Weather, Emotional, Body Parts, Animal, Business, Slang) across 3 difficulty levels
- **Grammar** — 18 grammar sections with interactive rules, exercises, and an integrated search bar above **Adjectives** supporting two modes (**Topic Names** and **Inside Rules**). Includes **Articles** (Rule, Fill-the-gap, Find the Mistake), **Adjective Order** (Rule, Sentence Builder), **Word Order** (Rule, Find the Mistake), dynamic topic lessons/exercises, and a premium **Tenses** section (which displays a `Premium` badge and links to `/store` for non-premium users)
- **My Vocabulary** — Personal vocabulary builder for authenticated users (`add`, `list`, `settings`, and `learn` with Cards, Multiple Choice, Type the Word, and Unscramble)
- **Games** — Wordle (4–8 letters), Wordsearch (4–7 letter grids), Memory, Word Dive (Dive into English vocabulary clues) and Negotiations (premium dialogue quests)

### Learning Mechanics & Gamification
- **Interactive Activities** — Cards (3D flip), Multiple Choice, Synonym Pair, Fill the Blanks / Fill the Gap, Find the Mistake, Sentence Builder, Letter Hunt, Word Check, Unscramble, Level Match, Error Hunt, Listen & Pick, Sentence Pairs, and Type the Word
- **Spaced Repetition (`Recall`)** — Scheduled review queue (`next_recall_at`) grouped across Words, Phrasal Verbs, Sentences, Idioms, and Grammar
- **Progress & Streaks** — Section completion percentages on `/profile`, status border highlights (green/purple), points system, and weekly streak bonuses
- **Audio Support** — English Text-to-Speech via `StrictEnglishTTS` (`SpeechSynthesis` API) and UI sound effects

### Subscription, Auth & PWA
- **Tiered Access** — Free and Premium content powered by Supabase auth/profiles and **Creem** checkout, customer portal, and webhook integration
- **PWA** — Installable mobile-first web app with `manifest.ts` and Service Worker (`public/sw.js`)
- **Support & Legal** — Built-in Help/Technical Support articles, Contact page, About, Privacy Policy, Terms of Use, and Account Deletion flow

## Tech Stack

### Frontend
- **Next.js 14.2.35** (App Router)
- **React 18.3.1** & **TypeScript 5.7.2**
- **Tailwind CSS 3.4.17** & **Radix UI** (`@radix-ui/react-slot`)
- **Lucide React 0.511.0**
- **React Hook Form 7.53.0** & **Zod 3.23.8**
- **Vercel Analytics 2.0.1**

### Backend, Database & Payments
- **Supabase** (`@supabase/supabase-js`, `@supabase/ssr`) — Authentication, PostgreSQL database, and RLS policies
- **Creem** (`@creem_io/nextjs`) — Subscription checkout, portal, and webhook verification

## Quick Start

1. **Clone and install**
   ```bash
   git clone <repository-url>
   cd eng_tobe_saas
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env.local` and fill in your Supabase keys:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

   Configure any payment/webhook environment variables required for Creem checkout in production.

3. **Database setup**

   Apply the base schema and migrations from `supabase/schema.sql`, `supabase/migrations.sql`, and `supabase/migrations/` in your Supabase SQL editor.

4. **Run development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```text
eng_tobe_saas/
├── app/
│   ├── page.tsx                        # Public landing page
│   ├── (app)/                          # App shell routes (home, learning, profile, store)
│   │   ├── home/                       # Authenticated home dashboard
│   │   ├── words/                      # Vocabulary categories & pronunciation
│   │   ├── sentences/                  # A1-C2, everyday situations, phrasal verbs
│   │   ├── phrasal-verbs/              # Dedicated phrasal verbs entry
│   │   ├── idioms/                     # Idioms by category & level
│   │   ├── grammar/                    # Grammar browser, search, rules & exercises
│   │   ├── vocabulary/                 # Personal "My Vocabulary" trainer
│   │   ├── games/                      # Wordle, Wordsearch, Memory, Negotiations
│   │   ├── recall/                     # Spaced repetition queue
│   │   ├── profile/                    # User stats & section progress
│   │   ├── store/ & checkout/          # Premium store & Creem checkout
│   │   ├── auth/                       # Login, signup, password reset, callback
│   │   └── about/, contact/, more/, settings/, technical-support/, delete-account/
│   └── api/                            # API routes (activity, learning-progress, points, streak, profile, premium, checkout, webhook/creem, games/daily-play, account/delete)
├── components/
│   ├── grammar/                        # GrammarSearchBrowser, GrammarTree, TensesSection, lessons & games
│   ├── words/, sentences/              # Section trees & pronunciation clients
│   ├── vocabulary/, recall/, cards/    # Personal dictionary, recall tree, flip cards
│   ├── games/, audio/, auth/, layout/  # Game clients, StrictEnglishTTS, TopBar, BottomNav
│   └── ui/                             # Shared UI primitives, CompletionModal, PremiumBadge, StreakBar
├── constants/                          # Categories, grammar tree (GRAMMAR_SECTIONS), grammar-lessons, UI copy
├── data/                               # Words, sentences, idioms, grammar exercises, wordsearch & wordle data
├── lib/                                # Supabase clients, progress & recall engine, vocabulary, sound effects
├── hooks/                              # useIsPremium, useUser, useSoundEffects, useAutoFlip, use-cookie-consent
├── types/                              # TypeScript definitions
└── supabase/                           # Base schema and SQL migrations
```

## Available Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)

## Documentation

- [STRUKTURA.md](./STRUKTURA.md) — Detailed project structure overview (in Russian)
- [CARDS_IMPLEMENTATION.md](./CARDS_IMPLEMENTATION.md) — Cards activity implementation notes

## License

This project is licensed under the MIT License.
