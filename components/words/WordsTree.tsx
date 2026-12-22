"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

import { PremiumBadge } from "@/components/ui/PremiumBadge";
import { Card } from "@/components/ui/card";
import { getIcon } from "@/lib/icons";
import { buildProgressKey, getProgressCardClass, type LearningProgressSnapshot } from "@/lib/learning-progress-shared";
import type { WordCategory } from "@/types";

interface WordsTreeProps {
  categories: WordCategory[];
  isPremium: boolean;
  progress: LearningProgressSnapshot;
}

export function WordsTree({ categories, isPremium, progress }: WordsTreeProps) {
  const [openCategories, setOpenCategories] = useState<string[]>([]);

  function toggleCategory(categoryId: string) {
    setOpenCategories((current) =>
      current.includes(categoryId) ? current.filter((item) => item !== categoryId) : [...current, categoryId]
    );
  }

  return (
    <div className="space-y-3">
      {categories.map((category, index) => {
        const Icon = getIcon(category.icon);
        const locked = !category.isFree && !isPremium;
        const isOpen = openCategories.includes(category.id);
        const categoryStatus = progress.containerStatuses[buildProgressKey({ section: "words", categoryId: category.id })] ?? "none";

        return (
          <div key={category.id} className={`fade-up fade-up-d${Math.min(index + 1, 5)}`}>
            <Card
              className={`words-category-card overflow-hidden ${getProgressCardClass(categoryStatus)}`}
              style={{ "--category-tint-color": category.id === "antonyms" ? "#4f46e5" : category.color } as CSSProperties}
            >
              <button
                type="button"
                onClick={() => toggleCategory(category.id)}
                className="flex w-full items-center gap-3 p-4 text-left"
              >
                <div className="category-icon" style={{ backgroundColor: `${category.color}25` }}>
                  <Icon className="h-5 w-5" style={{ color: category.color }} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <p className="truncate text-sm font-semibold">{category.name}</p>
                    {category.topics?.length ? (
                      <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-zinc-400">
                        {category.topics.length} {category.topics.length === 1 ? "topic" : "topics"}
                      </span>
                    ) : null}
                    {locked ? <PremiumBadge /> : null}
                  </div>
                  <p className="truncate text-[11px] text-zinc-500">{category.description}</p>
                </div>
                {isOpen ? <ChevronDown className="h-5 w-5 text-zinc-500" /> : <ChevronRight className="h-5 w-5 text-zinc-500" />}
              </button>

              {isOpen ? (
                <div className="border-t border-border-subtle px-4 pb-4">
                  {category.topics?.length ? (
                    <div className="space-y-3 pt-3">
                      {category.topics.map((topic) => {
                        const hasActivities = Boolean(topic.activities?.length);
                        const topicLocked = !topic.isFree && !isPremium;
                        const topicStatus = progress.containerStatuses[
                          buildProgressKey({ section: "words", categoryId: category.id, topicId: topic.id })
                        ] ?? "none";

                        return (
                          <div key={topic.id} className={`tree-item ${getProgressCardClass(topicStatus)}`}>
                            {topic.subcategories ? (
                              <Link
                                href={topicLocked ? "/store" : `/words/${category.id}/${topic.id}`}
                                className="flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-hover"
                              >
                                <div>
                                  <div className="mb-1 flex items-center gap-2">
                                    <p className="text-sm font-medium text-white">{topic.name}</p>
                                    {topicLocked ? <PremiumBadge /> : null}
                                  </div>
                                  <div className="text-[11px]">
                                  {topic.description?.includes('||') ? (
                                    <>
                                      <div className="text-zinc-500">{topic.description.split('||')[0]}</div>
                                      <div className="text-cyan-400 font-medium">{topic.description.split('||')[1]}</div>
                                    </>
                                  ) : (
                                    <div className="text-zinc-500">{topic.description}</div>
                                  )}
                                </div>
                                </div>
                                <ChevronRight className="h-4 w-4 text-zinc-500" />
                              </Link>
                            ) : topic.activities ? (
                              <Link
                                href={topicLocked ? "/store" : `/words/${category.id}/${topic.id}`}
                                className="flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-hover"
                              >
                                <div>
                                  <div className="mb-1 flex items-center gap-2">
                                    <p className="text-sm font-medium text-white">{topic.name}</p>
                                    {topicLocked ? <PremiumBadge /> : null}
                                  </div>
                                  <div className="text-[11px]">
                                  {topic.description?.includes('||') ? (
                                    <>
                                      <div className="text-zinc-500">{topic.description.split('||')[0]}</div>
                                      <div className="text-cyan-400 font-medium">{topic.description.split('||')[1]}</div>
                                    </>
                                  ) : (
                                    <div className="text-zinc-500">{topic.description}</div>
                                  )}
                                </div>
                                </div>
                                <ChevronRight className="h-4 w-4 text-zinc-500" />
                              </Link>
                            ) : (
                              <Link
                                href={locked ? "/store" : topic.href ?? category.href}
                                className="flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-hover"
                              >
                                <div>
                                  <p className="text-sm font-medium text-white">{topic.name}</p>
                                  <div className="text-[11px]">
                                  {topic.description?.includes('||') ? (
                                    <>
                                      <div className="text-zinc-500">{topic.description.split('||')[0]}</div>
                                      <div className="text-cyan-400 font-medium">{topic.description.split('||')[1]}</div>
                                    </>
                                  ) : (
                                    <div className="text-zinc-500">{topic.description}</div>
                                  )}
                                </div>
                                </div>
                                <ChevronRight className="h-4 w-4 text-zinc-500" />
                              </Link>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="pt-3">
                      <Link
                        href={locked ? "/store" : category.href}
                        className="tree-item flex items-center justify-between gap-3 px-4 py-3 text-sm text-zinc-400 transition-colors hover:bg-surface-hover"
                      >
                        <span>Open {category.name}</span>
                        <ChevronRight className="h-4 w-4 text-zinc-500" />
                      </Link>
                    </div>
                  )}
                </div>
              ) : null}
            </Card>
          </div>
        );
      })}
    </div>
  );
}
