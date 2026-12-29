# Архитектура раздела Grammar

Документ описывает устройство раздела **Grammar** в приложении: маршрутизацию, дерево тем, хранение уроков и генерацию тестов.

---

## 1. Структура тем и категорий

Главный справочник всех разделов и подтем находится в `constants/grammar.ts` (`GRAMMAR_SECTIONS`):

- Каждый элемент `GrammarSection` описывает категорию (например, `adjectives`, `conditional-sentences`, `tenses`, `articles`, `word-order`) и содержит вложенный массив `topics?: GrammarTopic[]`.
- Поиск темы вложенной структуры выполняется через `findGrammarTopic(topics, topicId)`.
- Категория `tenses` отмечена как премиум-раздел: при переходе без подписки (`isPremium()`) выполняется редирект на `/store`.

---

## 2. Маршрутизация (`app/(app)/grammar/`)

В разделе используются два подхода: **общий динамический маршрут** для большинства категорий и **выделенные маршруты** для особых форматов.

### Общий динамический маршрут (`[categoryId]/[topicId]`)
- `app/(app)/grammar/page.tsx` — главная страница раздела (`GrammarSearchBrowser` + `GRAMMAR_SECTIONS`).
- `app/(app)/grammar/[categoryId]/[topicId]/page.tsx` — экран выбора активности для конкретной темы (`Rule` и `Find the Mistake`).
- `app/(app)/grammar/[categoryId]/[topicId]/rule/page.tsx` — страница с правилом и примерами (рендерится через `GrammarLessonRenderer`, а для `adjective-order` дополнительно используется `AdjectiveOrderLesson`).
- `app/(app)/grammar/[categoryId]/[topicId]/find-the-mistake/page.tsx` — выбор уровня сложности (1–4).
- `app/(app)/grammar/[categoryId]/[topicId]/find-the-mistake/[levelId]/page.tsx` — игра «Find the Mistake» (`GrammarFindMistakeGame`).

### Выделенные маршруты
1. **Articles (`app/(app)/grammar/articles/`)**
   - `page.tsx`, `rule/page.tsx`
   - `fill-the-gap/` и `fill-the-gap/[levelId]/page.tsx` — активность заполнения пропусков.
   - `find-the-mistake/` и `find-the-mistake/[levelId]/page.tsx` — «Find the Mistake» на базе `getGrammarMistakeLevels("articles", "articles")`.
2. **Word Order (`app/(app)/grammar/word-order/`)**
   - `page.tsx`, `rule/page.tsx`
   - `find-the-mistake/` и `find-the-mistake/[levelId]/page.tsx` — отдельный игровой режим перестановки двух слов/фрагментов в предложении.
3. **Adjective Order (`app/(app)/grammar/adjective-order/`)**
   - `page.tsx`, `rule/page.tsx`
   - `sentence-builder/` и `sentence-builder/[levelId]/page.tsx` — конструктор предложений.

---

## 3. Хранение контента уроков (`constants/`)

- **`constants/grammar-lessons/*.ts`** — 17 тематических файлов с подробными уроками (`adjectives.ts`, `adverbs.ts`, `conditionals.ts`, `tenses.ts` и др.) и общий файл типов `constants/grammar-lessons/types.ts`.
  - Каждый урок (`GrammarLesson`) состоит из `intro`, массива `blocks` (`text`, `table`, `examples`, `mistakes`, `tip`) и блока `review`.
  - Блок `mistakes` хранит пары `{ incorrect, correct, explanation }`.
  - Блоки `text` и `examples` содержат массив `examples`.
- **`constants/grammar-examples.ts`** — словарь `GRAMMAR_EXAMPLES` с дополнительными правильными примерами предложений по `topicId`.

---

## 4. Хранение и генерация тестов (`data/grammar/`)

- **`data/grammar/find_the_mistake.ts`** — диспетчер тестов `getGrammarMistakeLevels(categoryId, topicId)`: для уже переделанных тем возвращает статические наборы, а для остальных сохраняет прежнюю генерацию.
  - Для тем на старой схеме генератор формирует **4 уровня** (`Starter`, `Developing`, `Intermediate`, `Advanced`) по **10 раундов**, по 5 вариантов ответа в каждом раунде (4 правильных предложения + 1 с ошибкой). Переделанные темы используют статические наборы такого же формата.
  - **Источники старого генератора:**
    1. Ошибки (`type: "mistakes"`) и примеры из `constants/grammar-lessons/*.ts` (подключены через словарь `LESSONS`).
    2. Дополнительные правильные предложения из `GRAMMAR_EXAMPLES[topicId]`.
    3. `MANUAL_MISTAKES` (внутри `find_the_mistake.ts`) — ручной список ошибок для тем без блока `mistakes` (`adjectives/adjective-order` и 5 тем в `tenses`).
    4. `fallbackCorrect` — базовый пул правильных предложений, если в теме меньше 4 уникальных примеров.
  - **Уникализация и нормализация:**
    - `cleanSentence()` удаляет префикс `Not:`, пояснения в скобках в конце строки и приводит первую букву к заглавной (`capitalizeSentence()`).
    - Данные переделанных тем выносятся в `data/grammar/<categoryId>/<topicId>.ts`. Все 8 подтем раздела `adjectives` (`adjective-basics.ts`, `adjective-order.ts`, `comparative-adjectives.ts`, `superlative-adjectives.ts`, `ed-ing-adjectives.ts`, `gradable-non-gradable.ts`, `adjective-preposition.ts`, `too-enough.ts`), а также `adverbs/adverb-basics.ts`, `adverbs/adverbs-of-manner.ts`, `adverbs/adverbs-of-frequency.ts`, `adverbs/adverbs-time-place.ts`, `adverbs/adverbs-of-degree.ts`, `adverbs/adverb-position.ts`, `adverbs/comparative-superlative-adverbs.ts`, `adverbs/adjectives-vs-adverbs.ts`, `articles/articles.ts`, `conditionals/zero-conditional.ts`, `conditionals/first-conditional.ts`, `conditionals/second-conditional.ts`, `conditionals/third-conditional.ts`, `conditionals/mixed-conditionals.ts`, `conditionals/unless-provided-as-long-as.ts`, `conditionals/in-case-even-if.ts`, `conditionals/wish-if-only.ts` и `gerunds-infinitives/gerunds-verb-ing.ts`, `gerunds-infinitives/infinitives-to-verb.ts`, `gerunds-infinitives/bare-infinitives.ts`, `gerunds-infinitives/verbs-followed-gerunds.ts` и `gerunds-infinitives/verbs-followed-infinitives.ts` и `gerunds-infinitives/verbs-followed-both-forms.ts`, `gerunds-infinitives/different-gerund-infinitive-meanings.ts` и `gerunds-infinitives/gerunds-after-prepositions.ts` и `modals/can-could.ts` и `modals/may-might.ts` и `modals/must-have-to.ts` и `modals/should-ought-to.ts` и `modals/will-would.ts` и `modals/need-neednt.ts` и `modals/permission-requests-offers.ts` и `modals/possibility-probability.ts` и `modals/modal-perfects.ts` и `modals/modals-passive.ts`, а также `nouns/collective-nouns.ts`, `nouns/common-proper-nouns.ts`, `nouns/countable-uncountable-nouns.ts`, `nouns/singular-plural-nouns.ts` и `nouns/irregular-plurals.ts` и `nouns/possessive-nouns.ts`, `nouns/compound-nouns.ts`, `nouns/noun-formation.ts` и `nouns/noun-noun-structures.ts` и `participles/present-participles.ts`, `participles/past-participles.ts`, `participles/perfect-participles.ts`, `participles/participial-adjectives.ts` и `participles/participial-clauses.ts`, `participles/reduced-relative-clauses.ts` и `participles/participle-clauses-cause-time-result.ts` содержат по 4 статических уровня с 10 раундами; в каждом раунде 4 правильных варианта и 1 ошибочный. Не переделанные темы продолжают использовать прежний общий генератор.
- **`data/grammar/articles/articles.ts`** — статические задания «Find the Mistake» для раздела Articles (4 уровня по 10 раундов).
- **`data/grammar/conditionals/zero-conditional.ts`** — статические задания «Find the Mistake» для Zero Conditional (4 уровня по 10 раундов).
- **`data/grammar/conditionals/first-conditional.ts`** — статические задания «Find the Mistake» для First Conditional (4 уровня по 10 раундов).
- **`data/grammar/wordorder/find_the_mistake.ts`** — статический набор `wordOrderMistakeLevels` (4 уровня по 10 заданий с `tokens` и `swapPair`).
- **`data/grammar/article/fill_the_gap.ts`** — статический набор `articleLevels` для игры «Fill the Gap».
- **`data/grammar/adjectiveorder/sentence_builder.ts`** — статический набор заданий для конструктора предложений `Adjective Order`.

---

## 5. UI-компоненты (`components/grammar/`)

- `GrammarTree.tsx`, `GrammarSearchBrowser.tsx`, `TensesSection.tsx` — навигация, поиск и отображение дерева тем.
- `GrammarLessonRenderer.tsx`, `AdjectiveOrderLesson.tsx` — рендеринг теории, таблиц, примеров и частых ошибок на странице `rule`.
- `GrammarMistakeLevels.tsx` — список уровней (1–4) со статусами прохождения.
- `GrammarFindMistakeGame.tsx` — интерактивная игра «Find the Mistake» (выбор варианта с ошибкой, показ исправления `correction`, объяснения `explanation`, прогресса и начисления очков).
- `GrammarRuleProgress.tsx`, `ArticlesRuleProgress.tsx`, `WordOrderRuleProgress.tsx`, `AdjectiveOrderRuleProgress.tsx` — отслеживание прогресса изучения правил.
