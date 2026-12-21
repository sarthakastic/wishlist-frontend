import type { Metadata } from "next";
import Link from "next/link";

import { BusinessInfo } from "@/components/legal/business-info";
import { LegalPage, LegalSection } from "@/components/legal/legal-page";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "The terms for using Wisho to create wishlists and contribute to wishes.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      intro={`These terms cover your use of ${BUSINESS.name}, operated by ${BUSINESS.legalName}. By using Wisho you agree to them.`}
    >
      <LegalSection title="What Wisho does">
        <p>
          Wisho lets you create wishlists for occasions, share them, and receive
          contributions towards the wishes on them. Contributions are gifts from one
          person to another. Wisho does not sell or deliver the items on a wishlist.
        </p>
      </LegalSection>

      <LegalSection title="Your account">
        <p>
          You sign in with your Google account. You are responsible for what happens under
          your account and for keeping your Google account secure.
        </p>
      </LegalSection>

      <LegalSection title="Your wishlists">
        <ul>
          <li>
            You choose whether a wishlist is private or public. Other Wisho users can see
            public wishlists.
          </li>
          <li>
            People you add as editors can change the wishlist. Viewers can only see it.
          </li>
          <li>
            Only add content you have the right to share. Don&apos;t use Wisho for
            anything unlawful, misleading or harmful.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Contributions and payments">
        <ul>
          <li>All amounts are in Indian Rupees (INR).</li>
          <li>
            Cashfree Payments processes every payment in its own checkout and settles
            contributions to the account the wisher has added.
          </li>
          <li>Wisho does not currently charge contributors or wishers a platform fee.</li>
          <li>
            A contribution counts towards a wish only after Cashfree confirms the payment.
          </li>
        </ul>
        <p>
          Refunds and cancellations are covered in the{" "}
          <Link href="/refund-policy">Refund and Cancellation Policy</Link>.
        </p>
      </LegalSection>

      <LegalSection title="Receiving contributions">
        <p>
          To receive contributions, you add a bank account or UPI ID and your PAN, which
          Cashfree uses to verify you. The details must be accurate and your own.
        </p>
      </LegalSection>

      <LegalSection title="Legal details">
        <ul>
          <li>
            <strong>Governing law and courts:</strong> these terms are governed by the
            laws of India. The courts at New Delhi have exclusive jurisdiction over any
            dispute.
          </li>
          <li>
            <strong>Limits on liability:</strong> Wisho is provided &quot;as is&quot;, and
            payments are processed by Cashfree Payments. To the extent the law allows, we
            aren&apos;t liable for indirect losses. Nothing in these terms limits rights
            you have under Indian consumer law.
          </li>
          <li>
            <strong>Effective date:</strong> 22 December 2026.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Contact">
        <BusinessInfo />
      </LegalSection>
    </LegalPage>
  );
}
