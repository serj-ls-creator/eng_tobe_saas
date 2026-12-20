import type { Metadata } from "next";
import { TopBarServer as TopBar } from "@/components/layout/TopBarServer";
import { SupportContent } from "@/components/technical-support/SupportContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Premium Access After Payment",
  description: "Troubleshooting premium access after completing a payment.",
});

export default function PremiumAccessPage() {
  return (
    <>
      <TopBar title="Premium Access" backHref="/technical-support" />
      <SupportContent
        title="Access to Premium Features After Payment"
        description="What to check when Premium does not appear after a purchase"
        sections={[
          {
            title: "Check Your Purchase and Account",
            content: [
              "Confirm that the payment provider shows the transaction as completed, not pending or declined.",
              "Make sure you are signed in to the English to be account used when making the purchase.",
              "Check the email account used for the purchase for a receipt or payment confirmation.",
              "If the payment is still processing, allow time for the provider to confirm it before trying again."
            ]
          },
          {
            title: "Refresh Premium Status",
            content: [
              "Open the Store page and check the current Premium status.",
              "Refresh the page, then sign out and sign back in to reload account access.",
              "Try opening the app in a current browser with a stable internet connection.",
              "Avoid purchasing again while the first transaction is pending, to prevent duplicate charges."
            ]
          },
          {
            title: "Contact Support",
            content: [
              "If the payment is completed but Premium is still unavailable, contact support from the Contact page.",
              "Include the account email, purchase date, payment provider, and transaction or receipt reference.",
              "Do not send full card numbers, passwords, or one-time verification codes."
            ]
          }
        ]}
        footerText="© 2025 English to be. All rights reserved."
      />
    </>
  );
}
