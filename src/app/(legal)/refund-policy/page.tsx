import type { Metadata } from "next";

import { BusinessInfo } from "@/components/legal/business-info";
import { LegalPage, LegalSection } from "@/components/legal/legal-page";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Refund and Cancellation Policy",
  description: "How cancellations, failed payments and refund requests work on Wisho.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund and Cancellation Policy"
      intro="How cancellations, failed payments and refund requests work for contributions made on Wisho."
    >
      <LegalSection title="Cancelling a contribution">
        <ul>
          <li>
            <strong>Before you pay:</strong> close the checkout. The contribution is not
            counted, and the unpaid order expires on its own.
          </li>
          <li>
            <strong>After you pay:</strong> a paid contribution can&apos;t be cancelled in
            the app, because it is settled to the wisher&apos;s account. Contact us to ask
            for a refund.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Asking for a refund">
        <p>
          Email <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> or call{" "}
          <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> with the wish you contributed
          to, the amount, the payment date and the reason.
        </p>
        <p>We refund a contribution when:</p>
        <ul>
          <li>you were charged twice for the same contribution</li>
          <li>you were charged a different amount from the one you chose</li>
          <li>money left your account but the contribution was not recorded as paid</li>
          <li>the payment was made without your permission</li>
        </ul>
        <p>
          Contributions are gifts, so we don&apos;t refund a paid contribution because you
          changed your mind.
        </p>
        <ul>
          <li>
            <strong>Time limit for asking:</strong> within 7 days of the payment.
          </li>
          <li>
            <strong>Time for the money to reach you:</strong> 7 to 10 working days after
            we approve the refund. It goes back to the same card, bank account or UPI ID
            you paid with.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Failed payments">
        <p>
          If money left your account but the contribution doesn&apos;t show as paid, open
          it under Contributions and check its status first. If it still isn&apos;t paid,
          contact us with the payment reference from your bank or UPI app.
        </p>
      </LegalSection>

      <LegalSection title="Items on a wishlist">
        <p>
          Wisho does not sell or ship items. For something bought from a shop, that
          shop&apos;s own return and refund policy applies.
        </p>
      </LegalSection>

      <LegalSection title="Effective date">
        <p>This policy takes effect on 22 December 2026.</p>
      </LegalSection>

      <LegalSection title="Contact">
        <BusinessInfo />
      </LegalSection>
    </LegalPage>
  );
}
