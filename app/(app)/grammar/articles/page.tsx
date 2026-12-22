import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, CircleHelp, Clock, PenLine, type LucideIcon } from "lucide-react";

import { TopBarServer as TopBar } from "@/components/layout/TopBarServer";
import { Card } from "@/components/ui/card";
import { buildProgressKey, getLearningProgressSnapshot, getProgressCardClass } from "@/lib/learning-progress";
import { createPageMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "Articles in English - Grammar Lesson",
  description: "Learn when to use a, an, the, and zero article with simple rules and interactive exercises.",
});

type ArticlesActivity =
  | {
      id: string;
      title: string;
      description: string;
      href: string;
      icon: LucideIcon;
      available: true;
    }
  | {
      id: string;
      title: string;
      description: string;
      icon?: LucideIcon;
      available: false;
    };

const ACTIVITIES: ArticlesActivity[] = [
  {
    id: "rule",
    title: "Rule",
    description: "A, an, the &mdash; made simple",
    href: "/grammar/articles/rule",
    icon: BookOpen,
    available: true
  },
  {
    id: "fill-the-gap",
    title: "Fill-the-gap",
    description: "a, an, the &amp; zero article",
    href: "/grammar/articles/fill-the-gap",
    icon: PenLine,
    available: true
  },
  { id: "find-the-mistake", title: "Find the Mistake", description: "Find the incorrect sentence", href: "/grammar/articles/find-the-mistake", icon: CircleHelp, available: true },
  { id: "swipe-game", title: "Swipe game", description: "Coming Soon", available: false },
  { id: "category-sort", title: "Category Sort", description: "Coming Soon", available: false },
  { id: "sentence-builder", title: "Sentence builder", description: "Coming Soon", available: false }
];

export default async function ArticlesPage() {
  const progress = await getLearningProgressSnapshot();

  const getActivityStatus = (activityId: string) => {
    if (activityId === "rule") {
      return (
        progress.activityStatuses[
          buildProgressKey({
            section: "grammar",
            categoryId: "articles",
            topicId: "rule",
            activityId: "rule"
          })
        ] ?? "none"
      );
    }
    if (activityId === "fill-the-gap") {
      return (
        progress.containerStatuses[
          buildProgressKey({
            section: "grammar",
            categoryId: "articles",
            topicId: "fill-the-gap"
          })
        ] ?? "none"
      );
    }
    if (activityId === "find-the-mistake") {
      return (
        progress.containerStatuses[
          buildProgressKey({
            section: "grammar",
            categoryId: "articles",
            topicId: "articles"
          })
        ] ?? "none"
      );
    }
    return "none";
  };

  return (
    <>
      <TopBar title="Articles" />
      <div className="content-shell pb-8">
        <div className="mb-4">
          <Link href="/grammar" className="text-xs text-zinc-500 transition-colors hover:text-zinc-300">
            &larr; Back to Grammar
          </Link>
        </div>

        <div className="mb-6 section-hero p-5">
          <div className="grammar-hero-eyebrow mb-2 text-[10px] uppercase tracking-[0.28em] text-theme">Grammar</div>
          <h1 className="mb-2 text-3xl font-black text-white">Articles</h1>
          <p className="max-w-md text-sm leading-6 text-zinc-200">
            Learn when English needs <span className="font-semibold text-white">a</span>,{" "}
            <span className="font-semibold text-white">an</span>, <span className="font-semibold text-white">the</span>,
            or no article at all.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {ACTIVITIES.map((activity, index) => {
            const status = getActivityStatus(activity.id);
            const card = (
              <Card
                className={`fade-up fade-up-d${Math.min(index + 1, 5)} min-h-[126px] overflow-hidden rounded-[24px] border p-4 transition-all ${
                  activity.available
                    ? `${getProgressCardClass(status) || "border-white/10"} hover:border-cyan-300/40 hover:bg-white/[0.08]`
                    : "border-white/10 opacity-55"
                }`}
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                  {activity.available && activity.icon ? (
                    <activity.icon className="h-5 w-5" />
                  ) : (
                    <Clock className="h-5 w-5" />
                  )}
                </div>
                <div className="mb-2 text-sm font-semibold text-white">{activity.title}</div>
                <div
                  className={`text-[11px] leading-relaxed ${activity.available ? "grammar-topic-card-subtitle text-theme" : "text-zinc-500"}`}
                  dangerouslySetInnerHTML={{ __html: activity.description }}
                />
              </Card>
            );

            return activity.available ? (
              <Link key={activity.id} href={activity.href}>
                {card}
              </Link>
            ) : (
              <div key={activity.id} aria-disabled="true">
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
