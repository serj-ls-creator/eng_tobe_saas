import type { Metadata } from "next";
import Link from "next/link";
import { TopBarServer as TopBar } from "@/components/layout/TopBarServer";
import { getCurrentProfile, isPremium } from "@/lib/isPremium";
import { StorePremiumCard } from "@/components/ui/StorePremiumCard";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Upgrade to Premium - Unlimited Learning",
  description: "Unlock all English grammar lessons, advanced word categories, and premium learning tools.",
});

export default async function StorePage() {
  const profile = await getCurrentProfile();
  const premium = await isPremium();

  const points = profile?.points ?? 0;
  const premiumExpiresAt = profile?.premium_expires_at ?? null;

  return (
    <>
      <TopBar title="Store" />
      <div className="content-shell pb-8">
        <div className="mb-4">
          <Link
            href="/home"
            className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            ← Back to Home
          </Link>
        </div>

        <h1 className="mb-6 text-3xl font-bold text-foreground">Store</h1>

        <StorePremiumCard
          points={points}
          isPremium={premium}
          premiumExpiresAt={premiumExpiresAt}
          subscriptionStatus={profile?.creem_subscription_status ?? null}
          activeProductId={profile?.creem_product_id ?? null}
          user={profile}
        />
      </div>
    </>
  );
}
