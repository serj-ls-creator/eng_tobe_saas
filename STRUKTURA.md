# Структура проекта Eng Tobe SaaS

## 📁 Корневые директории

### 📁 `app/` — Страницы и роутинг Next.js App Router
- **`page.tsx`** — Публичная посадочная страница (`LandingPage`)
- **`layout.tsx`** — Глобальный layout приложения
- **`globals.css`** — Глобальные стили, включая `.glass-card`, `.section-hero`, `.content-shell`, анимации
- **`manifest.ts`** — PWA-манифест для установки приложения
- **`loading.tsx`** — Глобальное состояние загрузки
- **`(app)/`** — Основная группа маршрутов приложения (`ThemedAppShell` + `BottomNav`)
  - **`home/`** — Внутренняя главная страница с карточками разделов, `StreakBar`, `WordOfDayCard` и блоком `Go Premium`
  - **`words/`** — Раздел лексики (`WordsTree`, `pronounce/pronunciation`, `pronounce/dont-pronounce`, динамические `[categoryId]/[topicId]`)
  - **`sentences/`** — Раздел предложений (`a1-c2/` с `error-hunt`, `level-match`, `pairs`, `phrases`; `everyday-situations/[topicId]`; `phrasal-verbs/[topicId]`)
  - **`phrasal-verbs/`** — Отдельная входная страница для фразовых глаголов
  - **`idioms/`** — Раздел идиом (`[categoryId]/[levelId]`: Cards, Multiple Choice, Synonym Pair, Fill the Blanks, Find the Mistake, Sentence Builder)
  - **`grammar/`** — Раздел грамматики с поиском (`GrammarSearchBrowser`: поиск по названиям тем *Topic Names* и внутри правил *Inside Rules*), деревом категорий (`GrammarTree`) и премиум-разделом времён (`TensesSection`):
    - **`articles/`** — `rule`, `fill-the-gap`, `find-the-mistake`
    - **`adjective-order/`** — `rule`, `sentence-builder/[levelId]`
    - **`word-order/`** — `rule`, `find-the-mistake/[levelId]`
    - **`[categoryId]/[topicId]/`** — Динамические страницы тем для всех разделов грамматики (`rule`, `find-the-mistake/[levelId]`), включая премиум-раздел `tenses`
  - **`vocabulary/`** — Персональный словарь `My Vocabulary` (`VocabularyAuthGuard`, `add/`, `list/`, `settings/`, `learn/` с режимами `cards`, `multiple-choice`, `type-the-word`, `unscramble`)
  - **`games/`** — Игры:
    - **`wordle/`** (`[length]`) — Угадай слово (4–8 букв)
    - **`wordsearch/`** (`[length]`) — Поиск слов в сетке букв
    - **`memory/`** (`[category]`) — Карточная игра на память
    - **`negotiation/`** (`[questId]`) — Диалоговые квесты (премиум)
  - **`recall/`** — Система интервального повторения (Words, Phrasal Verbs, Sentences, Idioms, Grammar)
  - **`profile/`** — Профиль пользователя, очки, стрики и глобальный прогресс по всем разделам
  - **`store/`** — Магазин и оформление Premium-подписки (`StorePremiumCard`)
  - **`checkout/`** — Маршрут оформления подписки через Creem
  - **`premium/`** — Страница премиум-доступа
  - **`more/`** — Дополнительные разделы и настройки
  - **`settings/`** — Настройки приложения (озвучка, звуковые эффекты, удаление аккаунта)
  - **`delete-account/`** — Удаление аккаунта (`DeleteAccountClient`)
  - **`contact/`** — Страница обратной связи
  - **`about/`** — О проекте, `privacy-policy/`, `terms-of-use/`
  - **`technical-support/`** — Справка и статьи поддержки (`account-deletion`, `application-freezing`, `browser-errors`, `data-loss`, `google-sign-in`, `mobile-layout`, `profile-settings`, `refund-policy`)
  - **`auth/`** — Авторизация (`login/`, `signup/`, `reset-password/`, `update-password/`, `callback/`, `actions.ts`)
- **`api/`** — API-маршруты:
  - **`account/delete/`** — Удаление аккаунта пользователя
  - **`activity/complete/`** — Фиксация завершения активностей
  - **`checkout/portal/`** — Клиентский портал оплаты Creem
  - **`games/daily-play/`** — Лимит бесплатных игр в день
  - **`learning-progress/record/`** — Запись прогресса обучения и расчёта интервального повторения (`next_recall_at`)
  - **`me/`** и **`me/premium/`** — Данные текущего пользователя и статус подписки
  - **`points/add/`** — Начисление очков
  - **`premium/buy/`** — Активация/покупка премиума
  - **`profile/`** — Получение и обновление профиля
  - **`streak/`** — Управление стриками
  - **`webhook/creem/`** — Обработка вебхуков платежей Creem

### 📁 `components/` — React-компоненты
- **`ui/`** — Базовые UI-компоненты: `button.tsx`, `card.tsx`, `input.tsx`, `progress.tsx`, `CategoryCard.tsx`, `ComingSoon.tsx`, `PremiumBadge.tsx`, `StreakBar.tsx`, `Icon.tsx`, `CompletionModal.tsx`, `FlyingWords.tsx`, `FlyingWordsEng.tsx`, `GlowBorder.tsx`, `StorePremiumCard.tsx`, `CookieConsentBanner.tsx`, `ErrorBoundary.tsx`
- **`layout/`** — Компоненты каркаса: `TopBar.tsx`, `TopBarServer.tsx`, `BottomNav.tsx`, `ProfileSection.tsx`, `ThemedAppShell.tsx`
- **`landing/`** — `LandingPage.tsx` (главная посадочная страница)
- **`home/`** — `WordOfDayCard.tsx` (слово дня)
- **`grammar/`** — `GrammarSearchBrowser.tsx` (поиск по грамматике с режимами *Topic Names* и *Inside Rules*), `GrammarTree.tsx`, `TensesSection.tsx`, `GrammarLessonRenderer.tsx`, `AdjectiveOrderLesson.tsx`, `GrammarFindMistakeGame.tsx`, `GrammarMistakeLevels.tsx`, трекеры правил (`ArticlesRuleProgress.tsx`, `AdjectiveOrderRuleProgress.tsx`, `WordOrderRuleProgress.tsx`, `GrammarRuleProgress.tsx`)
- **`words/`** — `WordsTree.tsx`, `DontPronounceLevelClient.tsx`, `PronunciationLevelClient.tsx`
- **`sentences/`** — `SentencesTree.tsx`
- **`vocabulary/`** — `VocabularyAuthGuard.tsx`
- **`recall/`** — `RecallTree.tsx`
- **`cards/`** — `FlipCard.tsx`, `IdiomFlipCard.tsx`, `PhrasalVerbFlipCard.tsx`
- **`games/`** — `NegotiationQuestClient.tsx`, `NegotiationResultModal.tsx`
- **`audio/`** — `StrictEnglishTTS.tsx` (строгий английский TTS через SpeechSynthesis API)
- **`auth/`** — `AuthForm.tsx`, `ResetPasswordForm.tsx`, `UpdatePasswordForm.tsx`
- **`account/`** — `DeleteAccountClient.tsx`
- **`about/`**, **`contact/`**, **`more/`**, **`technical-support/`**, **`pwa/`** — клиентские компоненты соответствующих страниц

### 📁 `constants/` — Константы и контент-структура
- **`ui.ts`** — Тексты интерфейса, цвета `UI_COLORS`, список `PREMIUM_FEATURES`
- **`categories.ts`** — Категории для Words (`CATS`), Sentences (`SENT_CATS`), Phrasal Verbs (`PHRASAL_VERBS_CAT`), Idioms (`IDIOM_CATS`), Grammar (`GRAMMAR_CATS`), Games (`GAME_CATS`)
- **`grammar.ts`** — Дерево из 18 грамматических разделов (`GRAMMAR_SECTIONS`, включая премиум-раздел `Tenses`) и хелпер `findGrammarTopic`
- **`grammar-lessons/`** — Детальные уроки по всем разделам грамматики (`adjectives.ts`, `adverbs.ts`, `conditionals.ts`, `gerunds-infinitives.ts`, `modals.ts`, `nouns.ts`, `participles.ts`, `passive-voice.ts`, `phrasal-verbs.ts`, `prepositions.ts`, `pronouns.ts`, `quantifiers.ts`, `questions.ts`, `reported-speech.ts`, `sentences.ts`, `tenses.ts`, `verbs.ts`, `types.ts`)
- **`grammar-examples.ts`** — Примеры для грамматических упражнений
- **`wordsOfTheDay.ts`** — Списки слов дня

### 📁 `data/` — Данные упражнений и игр
- **`words/`** — `basicadvanced/`, `antonyms/`, `formalinformal/`, `rudepolite/`, `slang/`, `timewords/`, `pronounce/`
- **`sentences/`** — `a1-c2-phrases.ts`, `everyday-situations.ts`, `phrasal-verbs/`
- **`idioms/`** — 7 категорий (`food`, `weather`, `emotional`, `body_parts`, `animal`, `business`, `slang`)
- **`grammar/`** — Упражнения грамматики:
  - `article/fill_the_gap.ts`
  - `adjectiveorder/sentence_builder.ts`
  - `wordorder/find_the_mistake.ts`
  - `find_the_mistake.ts`
- **`games/`** — `wordle-words.ts`, `negotiation/perfect-suit.ts`, `wordsearch/` (`generator.ts`, `words-4.ts`..`words-7.ts`)
- **`pic/`** — Иллюстрации категорий (`words.png`, `sentences.png`, `idioms.png`, `grammar.png`, `phverbs.png`, `games.png`)

### 📁 `lib/` и `hooks/` — Утилиты и хуки
- **`lib/supabase.ts`**, **`lib/supabase-browser.ts`** — Серверный, админский и браузерный клиенты Supabase
- **`lib/learning-progress.ts`**, **`lib/learning-progress-client.ts`**, **`lib/learning-progress-shared.ts`** — Прогресс обучения, расчёт процентов по разделам профиля (`words`, `phrasalVerbs`, `sentences`, `idioms`, `grammar`) и очередь интервального повторения (Recall)
- **`lib/vocabulary.ts`** — Логика персонального словаря
- **`lib/isPremium.ts`**, **`lib/profile.ts`**, **`lib/idioms.ts`**, **`lib/icons.tsx`**, **`lib/metadata.ts`**, **`lib/sound-effects.ts`**, **`lib/complete-activity.ts`**, **`lib/add-points.ts`**, **`lib/usePoints.ts`**, **`lib/utils.ts`**
- **`hooks/`** — `useIsPremium.ts`, `useUser.ts`, `useSoundEffects.ts`, `useAutoFlip.ts`, `use-cookie-consent.ts`

### 📁 `types/` и `supabase/`
- **`types/index.ts`** — Основные TypeScript-типы проекта
- **`supabase/schema.sql`** — Базовая схема базы данных
- **`supabase/migrations.sql`** и **`supabase/migrations/`** — Последовательные SQL-миграции (`learning_activity_progress`, поддержка `grammar` в прогрессе, `user_vocabulary`, `vocabulary_sets`, `passed_activities`, `secure_dictionary`, `vocabulary_free_slots`, `daily_free_games`)

---

## 🎨 Навигация и UI

### Нижняя навигация (`components/layout/BottomNav.tsx`)
Скрывается на экранах активностей и включает 5 основных вкладок:
1. **Home** (`/home`)
2. **Recall** (`/recall`)
3. **Profile** (`/profile`)
4. **Store** (`/store`)
5. **More** (`/more`)

### Поиск в разделе Grammar (`components/grammar/GrammarSearchBrowser.tsx`)
- Расположен над секцией **Adjectives** на странице `/grammar`.
- Поддерживает 2 режима: **Topic Names** (поиск по названиям тем и категорий) и **Inside Rules** (поиск внутри текстов правил и примеров).
- Подсвечивает найденные фрагменты голубым акцентом (`cyan`), отображает быстрые теги-подсказки и прогресс.
- Темы премиум-раздела **Tenses** при отсутствии подписки помечаются бейджем `PremiumBadge` и при клике перенаправляют на `/store`.

---

## 🛠️ Технологический стек

- **Frontend**: Next.js 14 (`App Router`), React 18, TypeScript 5.7, Tailwind CSS 3.4, Lucide React, Radix UI (`@radix-ui/react-slot`), React Hook Form, Zod, Vercel Analytics
- **Backend & DB**: Supabase (`@supabase/ssr`, `@supabase/supabase-js`)
- **Платежи**: Creem (`@creem_io/nextjs`) + webhook/portal API
- **PWA**: `manifest.ts`, Service Worker (`public/sw.js`), `PwaRegister`

---

## 📋 Скрипты (`package.json`)

- **`npm run dev`** — Запуск dev-сервера
- **`npm run build`** — Production-сборка
- **`npm run start`** — Запуск production-сборки
- **`npm run lint`** — Проверка кода ESLint
- **`npm run typecheck`** — Проверка типов TypeScript (`tsc --noEmit`)
