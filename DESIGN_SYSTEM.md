# Design system

This document describes the shared visual language for the signed-in application. The public landing page is intentionally out of scope and keeps its own visual treatment.

## Foundations

- **Typeface:** Inter for interface text. Keep the system IPA fallback for pronunciation symbols and phonetic text.
- **Layout:** Mobile-first app shell, centered at a maximum width of 430px. Use the shared page insets (`--space-page-x`, `--space-page-top`) and adapt layouts at existing responsive breakpoints.
- **Spacing:** Prefer Tailwind's 4px spacing scale. Use the shared page inset utilities for page boundaries; use consistent 2/3/4/6 spacing steps for compact, standard, card, and section gaps.
- **Shape:** Cards use `--radius-card` (16px). Controls use `--radius-control` (12px); pills remain fully rounded where their shape conveys status or category.
- **Surfaces:** `--color-background` is the app canvas, `--color-surface` is a standard card, and `--color-surface-raised` is a nested or elevated surface. `--color-surface-hover` is for quiet hover feedback; `--color-border` and `--color-border-subtle` provide standard and low-contrast outlines.
- **Text:** `--color-foreground` is primary text; muted text uses the zinc scale. Keep body copy readable and reserve tiny text for metadata.
- **Interaction:** Shared buttons and inputs use the current route accent for focus and primary actions. Keep visible focus, disabled, pressed, and hover states.
- **Feedback:** Success, error, warning, and neutral information keep semantic colors across every theme. A route accent must not replace correctness feedback.

## Color modes

The signed-in application defaults to light mode. Dark mode is an optional, persistent app preference stored as `app-color-mode`; it is applied by the app shell through `data-color-mode`. An existing explicit mode choice is preserved. The public landing page is outside this preference and keeps its existing dark design.

| Token | Dark | Light |
| --- | --- | --- |
| App background | `#050505` | `#FAFAFA` |
| Standard surface | `#101010` | `#FFFFFF` |
| Raised surface | `#181818` | `#F4F4F5` |
| Main text | `#FFFFFF` | `#171717` |
| Muted text | `#A1A1AA` | `#737373` |
| Border | `rgba(255, 255, 255, 0.10)` | `#DBDBDB` |

Light mode keeps the existing component geometry and route accents while changing the app canvas and shared surfaces to neutral light colors. Maintain readable foreground/background contrast for every activity state. The top app bar and its dropdown menu use the same floating, rounded layout and solid blue-gray fill (`#344B66`), with the logo and subtitle on the left and counters plus menu on the right. Dark mode keeps its near-black fill. Points and streak symbols remain yellow in both modes. Recall follows the saved app theme and uses neutral gray surfaces and dark text in light mode while retaining the Words accent. The global mode preference is shared across app pages.

### Home category artwork

Home uses the dedicated light-theme category artwork from `data/pic/light` when light mode is active. Keep the artwork at `opacity: 0.8` (20% dimming) so text stays readable without washing out the illustrations. Category names use compact white translucent pills with black text and no shadow; supporting descriptions remain plain text without an outline. The Word of the Day “Add to My Vocabulary” button is solid cyan in light mode, matching the cyan start of its dark-mode gradient.

### Light activity controls

- Shared English speech buttons use a yellow-orange surface (`#E58A00`) with a white speaker icon in light mode; hover deepens the orange (`#C96F00`). Dark mode retains the yellow treatment.
- Section hero panels across all app sections use a slightly darker cool gray (`#E9EDF1`) in light mode. Their background illustrations are shown at `opacity: 0.8` for additional visibility; text remains above the translucent overlay.
- Grammar search matches use a cyan highlight (`#67E8F9`) with black text in light mode.
- Grammar, Words, Phrasal Verbs, Idioms, Sentences, and Games category cards (`.grammar-category-card`, `.words-category-card`, `.category-tint-card`) use a subtle light-mode-only tint derived from each category's icon color (`6%` color-mix with `#FFFFFF` for background and `14%` for border). Grammar and Words expandable cards also show topic count pills (`N topic` / `N topics`) next to category titles.
- Grammar hero eyebrows (`.grammar-hero-eyebrow`) and topic activity card subtitles (`.grammar-topic-card-subtitle`) use dark blue (`#1D4ED8`) in light mode for crisp readability on light surfaces.
- Idioms (`IdiomFlipCard`) and Phrasal Verbs (`PhrasalVerbFlipCard`) card activities share the `.flip-card-face` class with Words (`FlipCard`), applying the warm light card surface (`#FFFAF2`), `#D8D3CF` border, and dark typography in light mode.
- Synonym Pair activities across Words, Idioms, and Phrasal Verbs omit the `FlyingWords` background animation in both dark and light modes, and selected items (`.synonym-pair-selected`) use dark blue (`#1D4ED8`) text in light mode while keeping `text-cyan-300` in dark mode.

## Route themes

Themes are applied by the signed-in app shell and inherited by nested pages and activities. Each route changes the accent family while retaining the same background, surfaces, typography, spacing, and component geometry.

| Section | Route | Accent | Direction |
| --- | --- | --- | --- |
| Home | `/home` | Pink `#FF3D71` | Energetic entry point; existing mixed-color highlights remain decorative exceptions. |
| My Vocabulary | `/vocabulary` | Purple `#A855F7` | Personal collection and review tools. |
| Games | `/games` | Yellow `#FFD93D` | Playful, high-visibility actions; maintain semantic game states. |
| Grammar | `/grammar` | Sky `#4FD1FF` | Clear instructional emphasis and examples. |
| Words | `/words` | Cyan `#00E5FF` | Vocabulary discovery and practice. |
| Sentences | `/sentences` | Green `#34D399` | Fluent, conversational practice. |
| Idioms | `/idioms` | Pink `#F472B6` | Expressive phrase learning. |
| Phrasal Verbs | `/phrasal-verbs` | Pink `#F472B6` | Follows the Idioms category treatment; topic icons use varied semantic colors. |
| Recall | `/recall` | Cyan `#00E5FF` | Intentionally follows Words styling. |
| Profile | `/profile` | Blue `#60A5FA` | Personal progress and account controls. |
| Store | `/store` | Amber `#FBBF24` | Premium and purchase actions. |
| More | `/more` | Neutral `#A1A1AA` | Utility pages and secondary navigation. |

## Tokens and implementation

Global values live in `app/globals.css` as CSS custom properties and are exposed to utility classes through `tailwind.config.ts`. The route accent tokens are `--color-accent`, `--color-accent-strong`, `--color-accent-soft`, and `--color-accent-foreground`; use `text-theme`, `bg-theme`, `bg-theme-soft`, and `border-theme` utilities when the accent is appropriate. Shared UI primitives live in `components/ui`; named layout and activity styles live in the `@layer components` section of `app/globals.css`.

When adding a page, use the shared components and token utilities first. Keep a local value only when it represents content-specific illustration, a semantic state, or a deliberate activity visualization. If such an exception is repeated, promote it to a named token or component and document its intent here.

## Migration status

- The signed-in app shell assigns route themes to nested paths; Recall inherits Words' accent.
- The signed-in app shell defaults to light mode, stores the selected preference, and leaves the landing page dark. Recall follows the same app theme preference as other signed-in pages.
- Light mode uses the neutral shared palette documented above; the app top bar remains black in either mode.
- Home's light category illustrations use 20% dimming and compact translucent white title pills.
- Foundation tokens are connected to Tailwind and shared Button, Input, Card, page-shell, top bar, streak/completion feedback, and bottom navigation styles.
- Secondary and outline buttons and input surfaces use the shared surface and border tokens; the app loading shell uses the same background tokens as the regular shell.
- Shared section hero panels now draw their accent from the active route theme.
- Recall tree surfaces use the shared card and border tokens, keeping Recall close to Words.
- Category icon containers in Words and Sentences trees and shared category cards use the same dimensions and control radius while retaining their topic colors.
- Repeated Grammar topic rows and the Tenses hero now use shared styles instead of duplicated gradient utility strings.
- Grammar lesson panels share a single `grammar-lesson-card` class that preserves their existing appearance.
- Grammar page labels, activity headings, and primary mistake-game actions use the Grammar route accent token; correctness feedback and difficulty colors remain semantic. In light mode, Grammar hero eyebrows and activity card subtitles shift to `#1D4ED8` for higher contrast, and Grammar and Words top-level category cards display expandable topic counts alongside a light-mode-only `6%` icon-color background tint.
- Nested topic rows in Words and Sentences share a subtle surface token while retaining their progress-state border colors.
- Words and Sentences tree links use the shared `surface-hover` token for their hover background, preserving the existing contrast.
- Words, Sentences, and Idioms share the `category-icon` geometry while keeping each category's own icon color.
- Common idle answer options in Words, Sentences, and Idioms use `answer-option-idle`; correct, incorrect, selected, and disabled states stay local to each activity.
- Profile progress meters and Store plan panels share named component styles; Profile and More primary controls use their route accent tokens.
- CategoryCard metadata and most section hero labels use the app's cyan learning accent; Grammar headings use the route accent. Phrasal Verbs topic icons follow the Idioms category-card treatment, with topic-specific green, violet, blue, and orange colors.
- Activity pages now share the `activity-shell` width and page-inset rule while keeping activity-specific classes.
- Words, Idioms, and Phrasal Verbs browsing pages (main, category/topic, level/subcategory) use a quieter section hero: a sentence-case eyebrow with an accent dot, `font-semibold` headings, relaxed body text, and `p-4` insets, while keeping the shared `section-hero` gradient background and route-accent border. Back links use a Lucide `ArrowLeft`.
- Idioms level pages and Phrasal Verbs topic pages render their activity and subcategory cards with multicolored Lucide icons: each card carries its own fitting icon and semantic color through local `IDIOM_ACTIVITY_ICONS` and `PHRASAL_VERB_SUBCATEGORY_STYLES` maps (`backgroundColor: ${color}25` container + matching icon color), complementing rather than replacing the route accent.
- Idioms (`IdiomFlipCard`) and Phrasal Verbs (`PhrasalVerbFlipCard`) flip cards share `.flip-card-face` with Words (`FlipCard`) for consistent light-mode card surfaces and typography; Phrasal Verbs `Letter Hunt` is marked `Coming Soon`; and Synonym Pair activities across Words, Idioms, and Phrasal Verbs omit `FlyingWords` and use `#1D4ED8` for selected item text in light mode.
- This migration is incremental: unique lesson illustrations, game-specific visuals, semantic status colors, and some legacy page styles still use local values. Review those in context before replacing them; the public landing page remains out of scope.
