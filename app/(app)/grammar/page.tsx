import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { TopBarServer as TopBar } from "@/components/layout/TopBarServer";
import { GRAMMAR_SECTIONS } from "@/constants/grammar";
import { GrammarSearchBrowser } from "@/components/grammar/GrammarSearchBrowser";
import { getLearningProgressSnapshot } from "@/lib/learning-progress";
import { isPremium } from "@/lib/isPremium";
import { createPageMetadata } from "@/lib/metadata";
import grammarArt from "@/data/pic/grammar.png";
import grammarLightArt from "@/data/pic/light/grammar.png";

export const dynamic = 'force-dynamic';

export const metadata: Metadata = createPageMetadata({
  title: "Simple English Grammar Rules and Lessons",
  description: "Learn clear English grammar rules with simple explanations, practical examples, and interactive exercises.",
});

export default async function GrammarPage() {
  const progress = await getLearningProgressSnapshot();
  const premium = await isPremium();

  return (
    <>
      <TopBar title="Grammar" />
      <div className="content-shell pb-4">
        <div className="mb-4">
          <Link 
            href="/home" 
            className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="mb-6 section-hero relative overflow-hidden p-5">
          <Image
            src={grammarArt}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="section-hero-art-dark pointer-events-none absolute right-0 top-1/2 w-[60%] -translate-y-1/2 select-none opacity-80"
          />
          <Image src={grammarLightArt} alt="" aria-hidden="true" draggable={false} className="section-hero-art-light pointer-events-none absolute right-0 top-1/2 w-[60%] -translate-y-1/2 select-none object-contain opacity-70" />
          <div className="grammar-hero-eyebrow relative z-10 mb-2 text-[10px] uppercase tracking-[0.28em] text-theme">Practice</div>
          <h1 className="relative z-10 mb-2 text-3xl font-black text-white">Grammar</h1>
          <p className="relative z-10 max-w-md text-sm leading-6 text-zinc-200">
            Learn the rules that help you build clear, accurate English sentences.
          </p>
        </div>

        <GrammarSearchBrowser sections={GRAMMAR_SECTIONS} progress={progress} isPremium={premium} />
      </div>
    </>
  );
}
