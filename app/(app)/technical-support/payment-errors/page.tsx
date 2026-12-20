import type { Metadata } from "next";
import { TopBarServer as TopBar } from "@/components/layout/TopBarServer";
import { SupportContent } from "@/components/technical-support/SupportContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Payment Processing Errors",
  description: "Troubleshooting failed, pending, or unrecognized Premium payments.",
});

export default function PaymentErrorsPage() {
  return (
    <>
      <TopBar title="Payment Issues" backHref="/technical-support" />
      <SupportContent
        title="Payment Processing Errors"
        description="Steps to take when a Premium payment does not complete as expected"
        sections={[
          {
            title: "Payment Declined or Unsuccessful",
            content: [
              "Check with your bank or payment provider to see whether they declined or blocked the transaction.",
              "Confirm that the payment details and billing information are current and entered correctly.",
              "Try again later or use another payment method supported by the checkout provider.",
              "Do not repeatedly submit a payment while an earlier attempt is still pending."
            ]
          },
          {
            title: "Pending or Duplicate Payment",
            content: [
              "A pending authorization may take time to settle or disappear; check its status with your provider.",
              "If you see more than one completed charge, keep the receipts and contact the payment provider and support.",
              "Include dates and transaction references, but never share full card details or security codes."
            ]
          },
          {
            title: "Payment Completed but Not Reflected",
            content: [
              "Confirm that the payment receipt shows a completed transaction.",
              "Sign in to the English to be account associated with the purchase and refresh the Store page.",
              "If the status remains incorrect, contact support with your account email, purchase date, provider, and receipt reference."
            ]
          }
        ]}
        footerText="© 2025 English to be. All rights reserved."
      />
    </>
  );
}
