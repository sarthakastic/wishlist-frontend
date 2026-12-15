import type { Metadata } from "next";

import { BusinessInfo } from "@/components/legal/business-info";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Contact us",
  description: "How to reach Wisho about your account, payments or contributions.",
};

export default function ContactPage() {
  return (
    <LegalPage
      title="Contact us"
      intro="Email or call us about your account, a payment, a contribution, or anything else to do with Wisho."
    >
      <section
        aria-labelledby="business-information"
        className="l-card mt-12 rounded-3xl p-6 sm:p-10"
      >
        <h2
          id="business-information"
          className="font-land-sans text-2xl font-medium tracking-tight text-land-text"
        >
          Business information
        </h2>
        <BusinessInfo className="mt-8 sm:text-lg [&_dt]:text-sm" />
      </section>
      <p className="mt-8 leading-relaxed text-land-muted">
        Writing about a payment? Include the wish you contributed to, the amount and the
        date so we can find it. Never send us your card number, UPI PIN or OTP.
      </p>
    </LegalPage>
  );
}
