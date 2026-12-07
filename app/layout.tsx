import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script";

import { PwaRegister } from "@/components/pwa/PwaRegister";
import { CookieConsentBanner } from "@/components/ui/CookieConsentBanner";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: "Learn English - Small steps. Real progress! | English to be",
    template: "%s | English to be",
  },
  description: "Learn English step by step with daily vocabulary, grammar rules, and fun interactive practice.",
  applicationName: "English to be",
  openGraph: {
    title: "Learn English - Small steps. Real progress! | English to be",
    description: "Learn English step by step with daily vocabulary, grammar rules, and fun interactive practice.",
    siteName: "English to be",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn English - Small steps. Real progress! | English to be",
    description: "Learn English step by step with daily vocabulary, grammar rules, and fun interactive practice.",
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico"
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "English to be"
  },
  formatDetection: {
    telephone: false
  }
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {/* Google Consent Mode v2 - Initialize with denied consent */}
        <Script id="google-consent-mode" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('consent', 'default', {
              'analytics_storage': 'denied',
              'ad_storage': 'denied',
              'ad_user_data': 'denied',
              'ad_personalization': 'denied'
            });`}
        </Script>

        {process.env.NODE_ENV !== "production" ? (
          <Script id="dev-service-worker-cleanup" strategy="beforeInteractive">
            {`if ("serviceWorker" in navigator) {
              const cleanupKey = "english-to-be-dev-sw-cleanups";
              const cleanupCount = Number(sessionStorage.getItem(cleanupKey) || "0");
              (async () => {
                const registrations = await navigator.serviceWorker.getRegistrations();
                const hadController = Boolean(navigator.serviceWorker.controller);
                if (!registrations.length && !hadController) return;
                await Promise.all(registrations.map((registration) => registration.unregister()));
                await caches.delete("english-to-be-v1");
                if (hadController && cleanupCount < 2) {
                  sessionStorage.setItem(cleanupKey, String(cleanupCount + 1));
                  window.location.reload();
                }
              })().catch(() => {});
            }`}
          </Script>
        ) : null}

        {/* Google Analytics */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-DNR5F704KM"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-config" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DNR5F704KM');`}
        </Script>

        <PwaRegister />
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
        <CookieConsentBanner />
        <Analytics />
      </body>
    </html>
  );
}
