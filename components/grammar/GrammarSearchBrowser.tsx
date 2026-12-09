"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { BookOpenText, ChevronRight, FileText, Search, X } from "lucide-react";

import { GrammarTree } from "@/components/grammar/GrammarTree";
import { TensesSection } from "@/components/grammar/TensesSection";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PremiumBadge } from "@/components/ui/PremiumBadge";
import type { GrammarSection, GrammarTopic } from "@/constants/grammar";
import { getIcon } from "@/lib/icons";
import {
  buildProgressKey,
  getProgressCardClass,
  type LearningProgressSnapshot
} from "@/lib/learning-progress-shared";

type GrammarSearchMode = "titles" | "rules";

interface GrammarSearchBrowserProps {
  sections: GrammarSection[];
  progress: LearningProgressSnapshot;
  isPremium: boolean;
}

interface SearchableGrammarItem {
  key: string;
  title: string;
  rule: string;
  breadcrumb: string;
  href: string;
  icon: string;
  color: string;
  isLocked: boolean;
  progressKey: string;
  titleSearchText: string;
  titleLower: string;
  breadcrumbLower: string;
  ruleLower: string;
  order: number;
}

const TENSE_CATEGORY_STYLES: Record<string, { icon: string; color: string }> = {
  "tense-basics": { icon: "Layers", color: "#a855f7" },
  "present-tenses": { icon: "CloudSun", color: "#f59e0b" },
  "past-tenses": { icon: "Clock3", color: "#06b6d4" },
  "future-forms-category": { icon: "CalendarDays", color: "#22c55e" },
  "tense-comparisons": { icon: "ArrowLeftRight", color: "#8b5cf6" },
  "time-expressions": { icon: "Clock3", color: "#14b8a6" },
  "common-tense-mistakes": { icon: "ShieldAlert", color: "#f97316" }
};

const QUICK_SUGGESTIONS: Record<GrammarSearchMode, readonly string[]> = {
  titles: [
    "Articles",
    "Present Perfect",
    "Conditionals",
    "Modals",
    "Passive",
    "Adjective Order",
    "Word Order",
    "Reported Speech"
  ],
  rules: [
    "yesterday",
    "since",
    "already",
    "going to",
    "-ing",
    "past participle",
    "there is",
    "can"
  ]
};

const QUERY_SYNONYMS: Record<string, string[]> = {
  if: ["conditional"],
  v1: ["irregular", "base"],
  v2: ["irregular", "past simple"],
  v3: ["irregular", "past participle"],
  ing: ["-ing", "gerund", "continuous", "participle"],
  ed: ["-ed", "past", "participle"],
  comparison: ["comparative", "superlative", "comparing"],
  compare: ["comparative", "superlative", "comparing", "vs"]
};

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/[’‘]/g, "'").trim();
}

function buildSearchIndex(sections: GrammarSection[], isPremium: boolean): SearchableGrammarItem[] {
  const items: SearchableGrammarItem[] = [];
  let order = 0;

  for (const section of sections) {
    const requiresPremium = section.id === "tenses" || !section.isFree;
    const isLocked = requiresPremium && !isPremium;

    if (!section.topics?.length) {
      const titleLower = normalizeText(section.name);
      const ruleLower = normalizeText(section.description);
      items.push({
        key: section.id,
        title: section.name,
        rule: section.description,
        breadcrumb: "Grammar",
        href: isLocked ? "/store" : section.href,
        icon: section.icon,
        color: section.color,
        isLocked,
        progressKey: buildProgressKey({ section: "grammar", categoryId: section.id }),
        titleSearchText: `${titleLower} grammar`,
        titleLower,
        breadcrumbLower: "grammar",
        ruleLower,
        order: order++
      });
      continue;
    }

    const collectTopics = (
      topics: GrammarTopic[],
      ancestors: string[],
      topGroupId?: string
    ) => {
      for (const topic of topics) {
        const currentTopGroupId = topGroupId ?? topic.id;
        if (topic.topics?.length) {
          collectTopics(topic.topics, [...ancestors, topic.name], currentTopGroupId);
          continue;
        }

        const tenseStyle =
          section.id === "tenses" ? TENSE_CATEGORY_STYLES[currentTopGroupId] : undefined;
        const breadcrumb = ancestors.join(" › ");
        const titleLower = normalizeText(topic.name);
        const breadcrumbLower = normalizeText(breadcrumb);
        const ruleLower = normalizeText(topic.rule);

        items.push({
          key: `${section.id}:${topic.id}`,
          title: topic.name,
          rule: topic.rule,
          breadcrumb,
          href: isLocked ? "/store" : `/grammar/${section.id}/${topic.id}`,
          icon: tenseStyle?.icon ?? section.icon,
          color: tenseStyle?.color ?? section.color,
          isLocked,
          progressKey: buildProgressKey({
            section: "grammar",
            categoryId: section.id,
            topicId: topic.id
          }),
          titleSearchText: `${titleLower} ${breadcrumbLower}`,
          titleLower,
          breadcrumbLower,
          ruleLower,
          order: order++
        });
      }
    };

    collectTopics(section.topics, [section.name]);
  }

  return items;
}

function matchesTokenInText(text: string, token: string): boolean {
  if (text.includes(token)) return true;
  const aliases = QUERY_SYNONYMS[token];
  return aliases ? aliases.some((alias) => text.includes(alias)) : false;
}

function filterAndScore(
  items: SearchableGrammarItem[],
  mode: GrammarSearchMode,
  normalizedQuery: string,
  tokens: string[]
): SearchableGrammarItem[] {
  return items
    .filter((item) => {
      const targetText = mode === "titles" ? item.titleSearchText : item.ruleLower;
      return tokens.every((token) => matchesTokenInText(targetText, token));
    })
    .map((item) => {
      let score = 0;

      if (mode === "titles") {
        if (item.titleLower === normalizedQuery) score += 120;
        else if (item.titleLower.startsWith(normalizedQuery)) score += 70;
        else if (item.titleLower.includes(normalizedQuery)) score += 45;

        if (tokens.every((token) => item.titleLower.includes(token))) score += 25;
        if (item.breadcrumbLower.includes(normalizedQuery)) score += 15;

        for (const token of tokens) {
          if (item.titleLower.includes(token)) score += 8;
          else if (item.breadcrumbLower.includes(token)) score += 4;
        }
      } else {
        if (item.ruleLower.includes(normalizedQuery)) score += 50;
        for (const token of tokens) {
          if (item.ruleLower.includes(token)) score += 10;
        }
      }

      return { item, score };
    })
    .sort((a, b) => b.score - a.score || a.item.order - b.item.order)
    .map((entry) => entry.item);
}

function highlightMatches(text: string, tokens: string[]): ReactNode {
  const validTokens = tokens.filter((token) => token.length >= 2);
  if (!validTokens.length) return text;

  const escaped = validTokens.map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, index) => {
    const isMatch = validTokens.some((token) => part.toLowerCase() === token);
    return isMatch ? (
      <span key={index} className="grammar-search-match rounded bg-cyan-400/25 px-0.5 text-cyan-200">
        {part}
      </span>
    ) : (
      part
    );
  });
}

/**
 * Interactive search and browse container for the Grammar section.
 * Supports switching between searching topic titles and searching inside grammar rules.
 */
export function GrammarSearchBrowser({
  sections,
  progress,
  isPremium
}: GrammarSearchBrowserProps) {
  const [query, setQuery] = useState("");
  const [searchMode, setSearchMode] = useState<GrammarSearchMode>("titles");

  const grammarSections = useMemo(
    () => sections.filter((section) => section.id !== "tenses"),
    [sections]
  );
  const tensesSection = useMemo(
    () => sections.find((section) => section.id === "tenses"),
    [sections]
  );

  const searchIndex = useMemo(
    () => buildSearchIndex(sections, isPremium),
    [sections, isPremium]
  );

  const normalizedQuery = normalizeText(query);
  const tokens = useMemo(
    () => normalizedQuery.split(/\s+/).filter(Boolean),
    [normalizedQuery]
  );

  const results = useMemo(() => {
    if (!tokens.length) return [];
    return filterAndScore(searchIndex, searchMode, normalizedQuery, tokens);
  }, [searchIndex, searchMode, normalizedQuery, tokens]);

  const alternativeResultsCount = useMemo(() => {
    if (!tokens.length || results.length > 0) return 0;
    const otherMode: GrammarSearchMode = searchMode === "titles" ? "rules" : "titles";
    return filterAndScore(searchIndex, otherMode, normalizedQuery, tokens).length;
  }, [searchIndex, searchMode, normalizedQuery, tokens, results.length]);

  const isSearching = tokens.length > 0;
  const placeholder =
    searchMode === "titles"
      ? "Search by topic name (e.g. Present Perfect, Articles, Modals)..."
      : "Search inside rules & examples (e.g. yesterday, since, -ing)...";

  return (
    <div>
      <div className="mb-5">
        <div
          role="group"
          aria-label="Grammar search mode"
          className="mb-2.5 grid grid-cols-2 gap-1 rounded-control border border-border bg-card p-1"
        >
          <button
            type="button"
            onClick={() => setSearchMode("titles")}
            aria-pressed={searchMode === "titles"}
            className={`flex h-9 items-center justify-center gap-1.5 rounded-[10px] px-3 text-xs font-semibold transition-all ${
              searchMode === "titles"
                ? "bg-cyan-400 text-black shadow-sm"
                : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
            }`}
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Topic Names</span>
          </button>
          <button
            type="button"
            onClick={() => setSearchMode("rules")}
            aria-pressed={searchMode === "rules"}
            className={`flex h-9 items-center justify-center gap-1.5 rounded-[10px] px-3 text-xs font-semibold transition-all ${
              searchMode === "rules"
                ? "bg-cyan-400 text-black shadow-sm"
                : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
            }`}
          >
            <BookOpenText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Inside Rules</span>
          </button>
        </div>

        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
            className="pl-10 pr-10 focus-visible:border-cyan-400/60 focus-visible:ring-cyan-400"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear grammar search"
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        {!isSearching ? (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {QUICK_SUGGESTIONS[searchMode].map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => setQuery(suggestion)}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200"
              >
                {suggestion}
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-2.5 flex items-center justify-between text-xs text-zinc-400">
            <span>
              {results.length === 1 ? "1 topic found" : `${results.length} topics found`}
            </span>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-cyan-400 transition-colors hover:text-cyan-300"
            >
              Clear search
            </button>
          </div>
        )}
      </div>

      {isSearching ? (
        results.length > 0 ? (
          <div className="space-y-2.5">
            {results.map((item) => {
              const Icon = getIcon(item.icon);
              const status = progress.containerStatuses[item.progressKey] ?? "none";

              return (
                <Link key={item.key} href={item.href} className="block">
                  <Card
                    className={`flex items-center gap-3 p-4 transition-colors hover:bg-white/[0.04] ${getProgressCardClass(status)}`}
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control"
                      style={{ backgroundColor: `${item.color}25` }}
                    >
                      <Icon className="h-5 w-5" style={{ color: item.color }} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-white">
                          {searchMode === "titles"
                            ? highlightMatches(item.title, tokens)
                            : item.title}
                        </span>
                        {item.isLocked ? <PremiumBadge /> : null}
                      </div>
                      <p className="mt-0.5 text-[11px] font-medium text-zinc-400">
                        {searchMode === "titles"
                          ? highlightMatches(item.breadcrumb, tokens)
                          : item.breadcrumb}
                      </p>
                      <p
                        className={`mt-1 text-[11px] leading-5 text-zinc-500 ${
                          searchMode === "rules" ? "" : "line-clamp-2"
                        }`}
                      >
                        {searchMode === "rules"
                          ? highlightMatches(item.rule, tokens)
                          : item.rule}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-zinc-500" />
                  </Card>
                </Link>
              );
            })}
          </div>
        ) : (
          <Card className="p-6 text-center">
            <p className="text-sm font-semibold text-white">
              No {searchMode === "titles" ? "topic names" : "rules"} found for &ldquo;{query.trim()}&rdquo;
            </p>
            {alternativeResultsCount > 0 ? (
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() =>
                    setSearchMode(searchMode === "titles" ? "rules" : "titles")
                  }
                  className="inline-flex h-9 items-center justify-center rounded-control bg-cyan-400 px-4 text-xs font-semibold text-black transition-colors hover:bg-cyan-300"
                >
                  Found {alternativeResultsCount}{" "}
                  {alternativeResultsCount === 1 ? "match" : "matches"} in{" "}
                  {searchMode === "titles" ? "Inside Rules" : "Topic Names"} &mdash; Switch
                </button>
              </div>
            ) : (
              <p className="mt-1.5 text-xs text-zinc-400">
                Try another keyword, like{" "}
                <button
                  type="button"
                  onClick={() =>
                    setQuery(searchMode === "titles" ? "articles" : "yesterday")
                  }
                  className="text-cyan-400 underline-offset-2 hover:text-cyan-300 hover:underline"
                >
                  {searchMode === "titles" ? "articles" : "yesterday"}
                </button>
                {" or "}
                <button
                  type="button"
                  onClick={() =>
                    setQuery(searchMode === "titles" ? "modals" : "since")
                  }
                  className="text-cyan-400 underline-offset-2 hover:text-cyan-300 hover:underline"
                >
                  {searchMode === "titles" ? "modals" : "since"}
                </button>
                .
              </p>
            )}
          </Card>
        )
      ) : (
        <>
          <GrammarTree sections={grammarSections} progress={progress} />
          {tensesSection ? (
            <TensesSection
              section={tensesSection}
              progress={progress}
              isPremium={isPremium}
            />
          ) : null}
        </>
      )}
    </div>
  );
}
