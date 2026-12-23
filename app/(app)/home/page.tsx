'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BookOpenText,
  MessageCircleMore,
  Lightbulb,
  Gamepad2,
  Rocket,
  BookOpen,
  BookMarked,
  ChevronRight,
} from "lucide-react";

import type { StaticImageData } from "next/image";
import { TopBar } from "@/components/layout/TopBar";
import { Card } from "@/components/ui/card";
import { StreakBar } from "@/components/ui/StreakBar";
import { WordOfDayCard } from "@/components/home/WordOfDayCard";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { UI_TEXT } from "@/constants/ui";
import { getWordOfTheDay } from "@/data/wordsOfTheDay";
import wordsArt from "@/data/pic/words.png";
import idiomsArt from "@/data/pic/idioms.png";
import phverbsArt from "@/data/pic/phverbs.png";
import sentencesArt from "@/data/pic/sentences.png";
import grammarArt from "@/data/pic/grammar.png";
import gamesArt from "@/data/pic/games.png";
import wordsLightArt from "@/data/pic/light/words.png";
import idiomsLightArt from "@/data/pic/light/idioms.png";
import phverbsLightArt from "@/data/pic/light/phrasalverbs.png";
import sentencesLightArt from "@/data/pic/light/sentences.png";
import grammarLightArt from "@/data/pic/light/grammar.png";
import gamesLightArt from "@/data/pic/light/games.png";

const quickLinks: Array<{
  href: string;
  title: string;
  subtitle: string;
  icon: typeof BookOpenText;
  color: string;
  image: StaticImageData;
  lightImage: StaticImageData;
}> = [
  { href: "/grammar", title: "Grammar + Tenses", subtitle: "24 categories", icon: BookOpen, color: "#34D399", image: grammarArt, lightImage: grammarLightArt },
  { href: "/words", title: "Words", subtitle: "7 categories", icon: BookOpenText, color: "#00E5FF", image: wordsArt, lightImage: wordsLightArt },
  { href: "/phrasal-verbs", title: "Phrasal verbs", subtitle: "4 topics", icon: Rocket, color: "#A855F7", image: phverbsArt, lightImage: phverbsLightArt },
  { href: "/idioms", title: "Idioms", subtitle: "7 topics", icon: Lightbulb, color: "#F472B6", image: idiomsArt, lightImage: idiomsLightArt },
  { href: "/sentences", title: "Sentences", subtitle: "A1 to C2", icon: MessageCircleMore, color: "#34D399", image: sentencesArt, lightImage: sentencesLightArt },
  { href: "/games", title: "Games", subtitle: "Wordle & more", icon: Gamepad2, color: "#FFD93D", image: gamesArt, lightImage: gamesLightArt },
];

export default function AppHomePage() {
  const [profile, setProfile] = useState<any>(null);
  const [premium, setPremium] = useState(false);
  const [wordOfTheDay, setWordOfTheDay] = useState(getWordOfTheDay());

  useEffect(() => {
    // Fetch profile data
    const fetchProfile = async () => {
      try {
        const response = await fetch(`/api/profile?t=${Date.now()}`, { cache: 'no-store' });
        if (response.ok) {
          const data = await response.json();
          setProfile(data.profile);
          setPremium(data.premium);
        } else {
          // User not logged in
          setProfile(null);
          setPremium(false);
        }
      } catch (error) {
        console.error('Failed to fetch profile:', error);
        setProfile(null);
        setPremium(false);
      }
    };
    
    fetchProfile();

    // Listen for auth state changes
    const handleAuthChange = () => {
      fetchProfile();
    };

    window.addEventListener('auth-state-changed', handleAuthChange);
    
    // Also refetch when page becomes visible (handles returning from logout)
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchProfile();
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      window.removeEventListener('auth-state-changed', handleAuthChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const streakBlock = (
    <div className="fade-up">
      {profile ? (
        <Link href="/profile" className="block">
          <StreakBar isLoggedIn />
        </Link>
      ) : (
        <StreakBar isLoggedIn={false} />
      )}
    </div>
  );

  const wordOfDayBlock = (
    <section className="fade-up fade-up-d4">
      <WordOfDayCard
        title={UI_TEXT.wordOfDayTitle}
        simple={wordOfTheDay.simple}
        synonym={wordOfTheDay.synonym}
        transcription={wordOfTheDay.transcription}
        explanation={wordOfTheDay.explanation}
        isLoggedIn={!!profile}
      />
    </section>
  );

  return (
    <>
      <TopBar showBrand points={profile?.points ?? 0} streak={profile?.total_streak ?? 0} />

      <div className="content-shell pb-6">
        <ErrorBoundary>
          <div className="space-y-4">
            {/* Word of the day first for all users */}
            {wordOfDayBlock}

            <section>
              <h2 className="fade-up fade-up-d2 mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Practice sections
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {quickLinks.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Link key={item.href} href={item.href}>
                      <Card className={`relative overflow-hidden p-4 transition-colors hover:bg-white/[0.04] fade-up fade-up-d${Math.min(index + 2, 5)}`}>
                        <img
                          src={item.image.src}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          className="home-category-art-dark pointer-events-none absolute right-0 top-1/2 w-[68%] -translate-y-1/2 select-none brightness-[0.8]"
                        />
                        <img
                          src={item.lightImage.src}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          className="home-category-art-light pointer-events-none absolute -right-2 bottom-0 h-[90%] w-[72%] select-none object-contain object-right-bottom"
                        />
                        <div className="relative z-10">
                          <div
                            className="mb-3 flex h-9 w-9 items-center justify-center rounded-control"
                            style={{ backgroundColor: `${item.color}18`, color: item.color }}
                          >
                            <Icon className="h-4.5 w-4.5" />
                          </div>
                          <div className="home-category-title-pill text-sm font-medium">{item.title}</div>
                          <div className="home-category-copy mt-0.5 text-xs">{item.subtitle}</div>
                        </div>
                      </Card>
                    </Link>
                  );
                })}

                <Link href="/vocabulary" className="col-span-2">
                  <Card className="p-4 transition-colors hover:bg-white/[0.04] fade-up fade-up-d5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-purple-500/15 text-purple-400">
                          <BookMarked className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="home-category-title-pill text-sm font-medium">My Vocabulary</span>
                            <span className="rounded-full bg-purple-500/15 px-2 py-0.5 text-[10px] font-medium text-purple-300">
                              Personal
                            </span>
                          </div>
                          <p className="home-category-copy mt-0.5 truncate text-xs">
                            Save custom words, search dictionary & practice
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              </div>
            </section>

            {/* Streak block after My Vocabulary */}
            {streakBlock}

            {!premium ? (
              <section className="pt-1">
                <Card className="fade-up fade-up-d5 p-4">
                  <div className="mb-1 text-sm font-semibold text-white">{UI_TEXT.premiumTitle}</div>
                  <p className="mb-3 text-xs leading-relaxed text-zinc-400">{UI_TEXT.premiumSubtitle}</p>
                  <Link
                    href="/store"
                    className="inline-flex h-10 items-center justify-center rounded-control bg-cyan-400 px-4 text-xs font-semibold text-black transition-colors hover:bg-cyan-300 active:scale-[0.98]"
                  >
                    {UI_TEXT.premiumCta}
                  </Link>
                </Card>
              </section>
            ) : null}
          </div>
        </ErrorBoundary>
      </div>
    </>
  );
}
