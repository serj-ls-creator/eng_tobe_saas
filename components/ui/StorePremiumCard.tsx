'use client';

import { useState } from 'react';
import { Star, Crown, Zap, Infinity as InfinityIcon } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { CreemCheckout } from '@creem_io/nextjs';

const POINTS_COST_1_MONTH = 20000;

// Creem product IDs (hardcoded to avoid extra env variables)
const CREEM_PRODUCT_IDS: Record<string, string> = {
  '1-month':  'prod_1Ta9foRvBsLmyjA4ZkG91H',
  '3-month':  'prod_3ezJTwIxra1Lnq0SNEhmzV',
  '6-month':  'prod_35D8qDdipvktUerPQxZNHu',
};

const PREMIUM_FEATURES = [
  'All Words categories',
  'All Idioms categories',
  'All Sentences categories',
  'All Grammar + Tenses categories',
  'My Vocabulary (unlimited words)',
  'Streaks & progress tracking',
  'All Games',
  'Future premium updates',
];

const PREMIUM_PLANS = [
  { id: '6-month', title: '6 Months', price: { whole: '$15', cents: '.99' }, monthly: '$2.67 / month', fullPrice: '$23.94', save: 'Save 33%', badge: 'Best value' },
  { id: '3-month', title: '3 Months', price: { whole: '$9', cents: '.49' }, monthly: '$3.16 / month', fullPrice: '$11.97', save: 'Save 20%', badge: 'Most popular' },
  { id: '1-month', title: '1 Month', price: { whole: '$3', cents: '.99' }, monthly: '$3.99 / month', fullPrice: null, save: null, badge: null },
];

const LIFETIME_PRODUCT_ID = process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_Lifetime ?? '';

interface UserProfile {
  id?: string;
  user_id?: string;
  email?: string;
  creem_subscription_status?: string | null;
  creem_product_id?: string | null;
}


interface Props {
  points: number;
  isPremium: boolean;
  premiumExpiresAt: string | null;
  subscriptionStatus: string | null;
  activeProductId: string | null;
  user: UserProfile | null;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function StorePremiumCard({ points, isPremium, premiumExpiresAt, subscriptionStatus, activeProductId, user }: Props) {
  const [loading, setLoading] = useState(false);
  const [portalLoading, setPortalLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [newExpiry, setNewExpiry] = useState<string | null>(premiumExpiresAt);
  const [currentPoints, setCurrentPoints] = useState(points);
  const [currentPremium, setCurrentPremium] = useState(isPremium);

  const canBuyWithPoints = currentPoints >= POINTS_COST_1_MONTH;
  const missing = POINTS_COST_1_MONTH - currentPoints;
  const isScheduledCancel = subscriptionStatus === 'scheduled_cancel';

  const handleBuyWithPoints = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/premium/buy', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Something went wrong');
      } else {
        setSuccess(true);
        setNewExpiry(data.premium_expires_at);
        setCurrentPoints(data.points_remaining);
        setCurrentPremium(true);
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleManageSubscription = async () => {
    setPortalLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/checkout/portal', {
        method: 'POST',
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? 'Failed to open subscription management');
        return;
      }

      if (data.portal_url) {
        window.location.href = data.portal_url;
        return;
      }

      setError('Portal link was not returned');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setPortalLoading(false);
    }
  };

  return (
    <div className="space-y-4">

      {currentPremium && newExpiry && (
        <div className="flex min-h-[52px] items-center justify-center rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-center text-sm text-green-400">
          <span className="leading-snug">
            Premium active until <span className="font-semibold whitespace-nowrap">{formatDate(newExpiry)}</span>
          </span>
        </div>
      )}

      <div className="relative z-10 pt-3">
        <div className="absolute top-3 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black shadow-[0_0_12px_rgba(0,229,255,0.45)]">
          Everything included
        </div>
        <Card className="store-plan-card relative px-6 pb-6 pt-8">
          <ul className="grid gap-2 sm:grid-cols-2">
            {PREMIUM_FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm text-zinc-400">
                <Zap className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                {feature}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {PREMIUM_PLANS.map((plan) => (
        <div
          key={plan.id}
          className={plan.badge ? 'relative z-10 pt-3' : 'relative'}
        >
          {plan.badge && (
            <div
              className={`absolute top-3 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-[0_0_12px_rgba(0,229,255,0.45)] ${plan.id === '6-month' ? 'bg-purple-400' : 'bg-cyan-400'}`}
              aria-hidden
            >
              {plan.badge}
            </div>
          )}

          <Card
            className={`store-plan-card relative px-6 pb-6 ${plan.badge ? 'pt-8' : 'pt-6'} ${
              plan.badge === 'Most popular'
                ? 'shadow-[0_0_40px_rgba(0,229,255,0.08)]'
                : ''
            }`}
          >
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20">
                  <Crown className="h-6 w-6 text-purple-400" />
                </div>
                <div>
                  <div className="text-base font-bold text-white">{plan.title}</div>
                  <div className="text-xs text-zinc-500">Full access to all content</div>
                </div>
              </div>

              <div className="flex items-baseline gap-2 mb-1">
                <div className="text-2xl font-black text-white">
                  {plan.price.whole}<span className="text-sm align-baseline leading-none">{plan.price.cents}</span>
                </div>
                {plan.id === '1-month' && (
                  <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                    Flexible
                  </span>
                )}
                {plan.save && (
                  <div className={`text-xs font-medium ${plan.badge === 'Most popular' ? 'text-cyan-400' : 'text-pink-400'}`}>
                    {plan.save}
                  </div>
                )}
              </div>
              <div className="mt-1 text-sm font-semibold text-cyan-300">{plan.monthly}</div>
              {plan.fullPrice && (
                <div className="mt-1 text-xs text-zinc-500 line-through">Full price: {plan.fullPrice}</div>
              )}

              {(() => {
                // Not logged in — the checkout flow will ask for account access next
                if (!user) {
                  return (
                    <div>
                      <Link
                        href="/auth/login"
                        className="w-full py-3 rounded-xl font-bold text-sm transition-colors text-center min-h-[44px] flex items-center justify-center"
                        style={{
                          background: 'linear-gradient(135deg, #A855F7, #00E5FF)',
                          color: '#000',
                        }}
                      >
                        Get {plan.title}
                      </Link>
                      <p className="mt-2 text-center text-[11px] text-zinc-500">Cancel anytime · Auto-renews</p>
                    </div>
                  );
                }

                const isCurrentPlan = currentPremium && activeProductId === CREEM_PRODUCT_IDS[plan.id];

                // This is the plan the user currently holds — show Manage + status block
                if (isCurrentPlan) {
                  return (
                    <div className="space-y-3">
                      <button
                        onClick={handleManageSubscription}
                        disabled={portalLoading}
                        className="w-full py-3 rounded-xl font-bold text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                        style={{
                          background: 'linear-gradient(135deg, #A855F7, #00E5FF)',
                          color: '#000',
                        }}
                      >
                        {portalLoading ? 'Opening...' : 'Manage Subscription'}
                      </button>
                      <div className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center">
                        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                          Subscription status
                        </p>
                        <p className="mt-1 text-sm font-semibold text-green-400">
                          {newExpiry
                            ? isScheduledCancel
                              ? `Premium active until ${formatDate(newExpiry)}`
                              : `Next billing date: ${formatDate(newExpiry)}`
                            : 'Subscription is active'}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                          {isScheduledCancel
                            ? 'Auto-renewal is turned off.'
                            : 'Your subscription is active. You can cancel anytime — premium stays active until the end of the billing cycle.'}
                        </p>
                      </div>
                    </div>
                  );
                }

                // Different plan while subscription is fully active — block to prevent double billing
                if (currentPremium && subscriptionStatus === 'active') {
                  return (
                    <div className="space-y-2">
                      <button
                        disabled
                        className="w-full py-3 rounded-xl font-bold text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                        style={{
                          background: 'linear-gradient(135deg, #A855F7, #00E5FF)',
                          color: '#000',
                        }}
                      >
                        Buy Premium — {plan.title}
                      </button>
                      <p className="text-xs text-zinc-500 text-center">
                        You already have an active subscription
                      </p>
                    </div>
                  );
                }

                // No premium, or subscription is scheduled_cancel (user can buy another plan)
                const productId = CREEM_PRODUCT_IDS[plan.id];
                return (
                  <CreemCheckout
                    productId={productId}
                    customer={user.email ? { email: user.email } : undefined}
                    successUrl="/store"
                    referenceId={user.user_id || user.id || ''}
                    metadata={{ source: 'web' }}
                  >
                    <button
                      className="w-full py-3 rounded-xl font-bold text-sm transition-colors hover:opacity-90 animate-pulse"
                      style={{
                        background: 'linear-gradient(135deg, #A855F7, #00E5FF)',
                        color: '#000',
                      }}
                    >
                      Buy Premium — {plan.title}
                    </button>
                    <p className="mt-2 text-center text-[11px] text-zinc-500">Cancel anytime · Auto-renews</p>
                  </CreemCheckout>
                );
              })()}
            </div>
          </Card>
        </div>
      ))}

      <Card className="store-plan-card relative px-6 pb-6 pt-6">
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20">
              <InfinityIcon className="h-6 w-6 text-emerald-400" />
            </div>
            <div>
              <div className="text-base font-bold text-white">LIFETIME ACCESS</div>
              <div className="text-xs text-zinc-500">Pay once. Learn forever.</div>
            </div>
          </div>

          <p className="text-sm text-zinc-400">Full access to all content. No renewals.</p>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-2xl font-black text-white">$29<span className="text-sm align-baseline leading-none">.99</span></span>
            <span className="text-sm text-zinc-500 line-through">$49.99</span>
          </div>
          <p className="mt-1 text-xs font-medium text-emerald-400">Save 40% · New Year offer until Jan 10</p>
          <div className="mt-3 space-y-1 text-xs text-zinc-400">
            <p>One payment · No auto-renew</p>
            <p>All future updates included</p>
          </div>

          {currentPremium && activeProductId === LIFETIME_PRODUCT_ID ? (
            <div className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-center text-sm font-semibold text-emerald-300">
              Lifetime access active
            </div>
          ) : !user ? (
            <Link
              href="/auth/login"
              className="mt-4 w-full py-3 rounded-xl font-bold text-sm transition-colors text-center min-h-[44px] flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #34D399, #00E5FF)', color: '#000' }}
            >
              Get Lifetime Access
            </Link>
          ) : LIFETIME_PRODUCT_ID ? (
            <CreemCheckout
              productId={LIFETIME_PRODUCT_ID}
              customer={user.email ? { email: user.email } : undefined}
              successUrl="/store"
              referenceId={user.user_id || user.id || ''}
              metadata={{ source: 'web' }}
            >
              <button
                className="mt-4 w-full py-3 rounded-xl font-bold text-sm transition-colors hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #34D399, #00E5FF)', color: '#000' }}
              >
                Get Lifetime Access
              </button>
            </CreemCheckout>
          ) : (
            <button disabled className="mt-4 w-full py-3 rounded-xl font-bold text-sm opacity-50 cursor-not-allowed">
              Lifetime Access unavailable
            </button>
          )}
          <p className="mt-2 text-center text-[11px] text-zinc-500">One payment · No auto-renew</p>
        </div>
      </Card>

      <Card className="store-plan-card relative px-6 pb-6 pt-6">
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-500/20">
              <Star className="h-6 w-6 text-yellow-400" />
            </div>
            <div>
              <div className="text-base font-bold text-white">1 Month via Points</div>
              <div className="text-xs text-zinc-500">Use your earned points for premium access</div>
            </div>
          </div>

          <div className="flex items-baseline gap-2 mb-1">
            <div className="text-2xl font-black text-white">{POINTS_COST_1_MONTH.toLocaleString()} pts</div>
            <div className="text-xs font-medium text-yellow-400">Points only</div>
          </div>

          <div className="rounded-xl border border-zinc-700/60 bg-zinc-950/70 px-4 py-4 mt-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">Current balance</p>
                <p className="text-xs text-zinc-500">Available points in your account</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-white">
                  {currentPoints > 0 ? `${currentPoints.toLocaleString()} pts` : 'No points yet'}
                </p>
                {!canBuyWithPoints && (
                  <p className="text-xs text-zinc-500">{missing.toLocaleString()} more needed</p>
                )}
              </div>
            </div>

            <button
              onClick={handleBuyWithPoints}
              disabled={!canBuyWithPoints || loading}
              className="mt-4 w-full py-3 rounded-xl font-bold text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                background: canBuyWithPoints ? 'linear-gradient(135deg, #A855F7, #00E5FF)' : undefined,
                backgroundColor: canBuyWithPoints ? undefined : 'rgba(255,255,255,0.05)',
                color: canBuyWithPoints ? '#000' : '#71717a',
              }}
            >
              {loading ? 'Processing...' : canBuyWithPoints ? 'Buy with points - 1 Month' : `Need ${missing.toLocaleString()} more pts`}
            </button>
          </div>
        </div>
      </Card>

      {error && <p className="text-xs text-red-400 text-center">{error}</p>}

      <p className="text-xs text-zinc-600 text-center">
        Earn points by completing activities · 10 pts per activity
      </p>

      <p className="text-xs leading-relaxed text-zinc-500 text-center">
        Subscriptions automatically renew for the same duration unless canceled at least 24 hours before the end of the current period. You can cancel anytime at no extra cost, and access continues until the end of the billing cycle. <strong>Lifetime Access</strong> is a one-time payment with no renewals — access lasts for the lifetime of the service. See{' '}
        <Link href="/about/terms-of-use" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">Terms of Use</Link>.
      </p>

    </div>
  );
}
