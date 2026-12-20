import type { Metadata } from "next";
import { TopBarServer as TopBar } from "@/components/layout/TopBarServer";
import { SupportContent } from "@/components/technical-support/SupportContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Subscription Management and Cancellation",
  description: "Help managing or cancelling an English to be Premium subscription.",
});

export default function SubscriptionManagementPage() {
  return (
    <>
      <TopBar title="Subscription Management" backHref="/technical-support" />
      <SupportContent
        title="Subscription Management and Cancellation"
        description="How to review your subscription and stop future renewals"
        sections={[
          {
            title: "Review Your Subscription",
            content: [
              "Open the Store page while signed in to the account connected to your subscription.",
              "Check the plan status and renewal information shown for your account.",
              "Keep your purchase confirmation so you can identify the provider and transaction if you need help."
            ]
          },
          {
            title: "Cancel a Subscription",
            content: [
              "Use the subscription management option provided by the payment provider that processed your purchase.",
              "Follow the provider's confirmation steps and save any cancellation confirmation.",
              "Uninstalling the app or signing out does not cancel a subscription.",
              "Cancellation generally stops future renewals; access may continue through the paid period, according to the plan terms."
            ]
          },
          {
            title: "If You Cannot Find or Cancel It",
            content: [
              "Check that you are signed in with the same account used for the purchase.",
              "Review the receipt to identify the payment provider and the account used there.",
              "If the provider cannot locate the subscription, contact support with your account email and receipt reference.",
              "Never include full payment card details or login codes in a support message."
            ]
          }
        ]}
        footerText="© 2025 English to be. All rights reserved."
      />
    </>
  );
}
