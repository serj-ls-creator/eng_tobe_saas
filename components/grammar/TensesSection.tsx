"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

import { PremiumBadge } from "@/components/ui/PremiumBadge";
import type { GrammarSection } from "@/constants/grammar";
import { getIcon } from "@/lib/icons";
import { buildProgressKey, getProgressCardClass, type LearningProgressSnapshot } from "@/lib/learning-progress-shared";
import grammarArt from "@/data/pic/grammar.png";
import grammarLightArt from "@/data/pic/light/grammar.png";

const tenseCategoryIcons: Record<string, { icon: string; color: string }> = {
  "tense-basics": { icon: "Layers", color: "#a855f7" },
  "present-tenses": { icon: "CloudSun", color: "#f59e0b" },
  "past-tenses": { icon: "Clock3", color: "#06b6d4" },
  "future-forms-category": { icon: "CalendarDays", color: "#22c55e" },
  "tense-comparisons": { icon: "ArrowLeftRight", color: "#8b5cf6" },
  "time-expressions": { icon: "Clock3", color: "#14b8a6" },
  "common-tense-mistakes": { icon: "ShieldAlert", color: "#f97316" },
};

export function TensesSection({ section, progress, isPremium }: { section: GrammarSection; progress: LearningProgressSnapshot; isPremium: boolean }) {
  const [openTopics, setOpenTopics] = useState<string[]>([]);
  const status = progress.containerStatuses[buildProgressKey({ section: "grammar", categoryId: section.id })] ?? "none";

  function toggleTopic(topicId: string) {
    setOpenTopics((current) => current.includes(topicId)
      ? current.filter((id) => id !== topicId)
      : [...current, topicId]);
  }

  function renderTopic(topic: NonNullable<GrammarSection["topics"]>[number], parentId = "", depth = 0): ReactNode {
    const key = parentId ? `${parentId}/${topic.id}` : topic.id;
    const isOpen = openTopics.includes(key);
    const categoryIcon = depth === 0 ? tenseCategoryIcons[topic.id] : undefined;
    const Icon = categoryIcon ? getIcon(categoryIcon.icon) : undefined;
    const topicStatus = progress.containerStatuses[buildProgressKey({ section: "grammar", categoryId: section.id, topicId: topic.id })] ?? "none";
    if (!topic.topics?.length) {
      return <Link key={key} href={isPremium ? `/grammar/${section.id}/${topic.id}` : "/store"}
        className={`grammar-topic-surface flex items-center justify-between gap-3 px-4 py-3 ${getProgressCardClass(topicStatus)}`}>
        <span className="min-w-0">
          <span className="flex items-center gap-2 text-sm font-medium text-white">{topic.name}{!isPremium ? <PremiumBadge /> : null}</span>
          <span className="mt-1 block text-[11px] leading-5 text-zinc-500">{topic.rule}</span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 text-zinc-500" />
      </Link>;
    }

    return <div
      key={key}
      className={`grammar-topic-surface overflow-hidden ${categoryIcon ? "grammar-category-card " : ""}${getProgressCardClass(topicStatus)}`}
      style={categoryIcon ? ({ "--grammar-category-color": categoryIcon.color } as CSSProperties) : undefined}
    >
      <button type="button" onClick={() => toggleTopic(key)} aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-white/[0.03]">
        {Icon && categoryIcon ? <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control" style={{ backgroundColor: `${categoryIcon.color}25` }}>
          <Icon className="h-5 w-5" style={{ color: categoryIcon.color }} />
        </span> : null}
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2 text-sm font-medium text-white">
            <span>{topic.name}</span>
            <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-zinc-400">
              {topic.topics.length} {topic.topics.length === 1 ? "topic" : "topics"}
            </span>
            {!isPremium ? <PremiumBadge /> : null}
          </span>
          <span className="mt-1 block text-[11px] leading-5 text-zinc-500">{topic.rule}</span>
        </span>
        {isOpen ? <ChevronDown className="h-4 w-4 shrink-0 text-zinc-500" /> : <ChevronRight className="h-4 w-4 shrink-0 text-zinc-500" />}
      </button>
      {isOpen ? <div className="space-y-2 border-t border-border bg-black/[0.08] p-3">
        {topic.topics.map((child) => renderTopic(child, key, depth + 1))}
      </div> : null}
    </div>;
  }

  return (
    <section className="mt-5" aria-labelledby="tenses-heading">
      <div className={`mb-6 section-hero relative overflow-hidden p-5 ${getProgressCardClass(status)}`}>
        <Image
          src={grammarArt}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="section-hero-art-dark pointer-events-none absolute right-0 top-1/2 w-[60%] -translate-y-1/2 select-none opacity-80"
        />
        <Image
          src={grammarLightArt}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="section-hero-art-light pointer-events-none absolute right-0 top-1/2 w-[60%] -translate-y-1/2 select-none object-contain opacity-70"
        />
        <div className="grammar-hero-eyebrow relative z-10 mb-2 text-[10px] uppercase tracking-[0.28em] text-theme">Practice</div>
        <div className="relative z-10 mb-2 flex items-center gap-3">
          <h2 id="tenses-heading" className="text-3xl font-black text-white">Tenses</h2>
          {!isPremium ? <PremiumBadge /> : null}
        </div>
        <p className="relative z-10 max-w-md text-sm leading-6 text-zinc-200">{section.description}</p>
      </div>

      <div className="space-y-2">
        {section.topics?.map((topic) => renderTopic(topic))}
      </div>
    </section>
  );
}
